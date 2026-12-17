import { api, type Certificate, type Project } from "./api";

export type PortfolioProject = Omit<Project, "createdAt" | "updatedAt"> & {
  summary?: string;
  publicationUrl?: string;
  imageCaption?: string;
};

export type PortfolioCertificate = Omit<Certificate, "createdAt" | "issueDate"> & {
  issueDate: string | null;
  credentialId?: string;
  referenceLabel?: string;
};

const projects: PortfolioProject[] = [
  {
    id: "db-la-nueva-estancia",
    slug: "la-nueva-estancia",
    title: "Elíseo Inmobiliaria · La Nueva Estancia",
    summary: "Sitio comercial de La Nueva Estancia en Víctor Larco con visor de lotes y recorridos 360°.",
    description: "Sitio comercial de La Nueva Estancia que centraliza información para quienes evalúan lotes, departamentos o casas en Víctor Larco. Reúne tipologías, ubicación y medios del proyecto; su visor contempla selección y filtros de lotes por estado y área, aunque el inventario oficial no está publicado en esta configuración. Incluye recorridos panorámicos 360°, enlaces a WhatsApp, formularios de solicitud y un asistente con Groq. Astro genera las páginas y expone endpoints para solicitudes y chat en despliegues con Cloudflare o Node.js.",
    imageUrl: "/projects/la-nueva-estancia.webp",
    imageAlt: "Portada de La Nueva Estancia con llamadas a explorar lotes y solicitar visita, sobre la propuesta residencial de Víctor Larco.",
    githubUrl: "https://github.com/David42024/eliseoinmobiliaria",
    liveUrl: null,
    featured: true,
    technologies: [
      { id: "db-lne-astro", name: "Astro", icon: "astro", color: "#FF5D01" },
      { id: "db-lne-ts", name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { id: "db-lne-node", name: "Node.js", icon: "nodejs", color: "#339933" },
      { id: "db-lne-cloudflare", name: "Cloudflare Pages / Workers", icon: "cloudflare", color: "#F38020" },
      { id: "db-lne-three", name: "Three.js", icon: "threejs", color: "#000000" },
      { id: "db-lne-groq", name: "Groq", icon: null, color: "#F55036" },
      { id: "db-lne-git", name: "Git", icon: "git", color: "#F05032" },
    ],
  },
  {
    id: "cv-nexa",
    slug: "nexa",
    title: "NEXA",
    summary: "Recomendador de ofertas para asesores de Movistar.",
    description: "Finalista de la hackathon AI Telecom Challenge, organizada por la Universidad de Lima e Integratel PerÃº (Movistar) en agosto de 2026. DesarrollÃ© la interfaz y el motor del MVP para asesores comerciales con los datos, indicadores y reglas de negocio proporcionados. NEXA recomienda la siguiente mejor oferta (NBO), explica cada recomendaciÃ³n con SHAP, genera guiones de venta con IA y permite seguir la gestiÃ³n hasta la venta.",
    imageUrl: "/portfolio/nexas.png",
    imageAlt: "Portada conceptual del motor de recomendaciones Nexa",
    imageCaption: "Portada conceptual del motor de recomendaciones.",
    githubUrl: "https://github.com/David42024/NEXA",
    liveUrl: null,
    publicationUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7499597396230758400/",
    featured: true,
    technologies: [{ id: "cv-shap", name: "SHAP", icon: null, color: null }],
  },
  {
    id: "cv-valola",
    slug: "valola",
    title: "Valola",
    summary: "Sistema multiagente para consultas de negocio por WhatsApp.",
    description: "Sistema que permite consultar inventario, finanzas, proveedores y marketing a travÃ©s de WhatsApp Business API. Integra agentes de IA con n8n, FastAPI, PostgreSQL, Redis, Qdrant y GPT-4. Presentado en Code & Impact: Demo Day CIS UNI.",
    imageUrl: "/portfolio/valola.webp",
    imageAlt: "Captura de la demo de Valola",
    imageCaption: "Captura de la demo de Valola.",
    githubUrl: "https://github.com/David42024/valola",
    liveUrl: "https://drive.google.com/drive/folders/1SxtgOKj-_f2KoXXQqlmhgpgKih9kFDHH?usp=sharing",
    featured: true,
    technologies: [
      { id: "cv-n8n", name: "n8n", icon: null, color: null },
      { id: "cv-fastapi", name: "FastAPI", icon: "fastapi", color: null },
      { id: "cv-postgres", name: "PostgreSQL", icon: "postgresql", color: null },
      { id: "cv-redis", name: "Redis", icon: "redis", color: null },
      { id: "cv-qdrant", name: "Qdrant", icon: null, color: null },
      { id: "cv-gpt4", name: "GPT-4", icon: null, color: null },
    ],
  },
  {
    id: "db-vineguard-ai",
    slug: "vineguard-ai",
    title: "VineGuard AI",
    summary: "DiagnÃ³stico de enfermedades en hojas de vid con visiÃ³n por computadora.",
    description: "Plataforma de inteligencia artificial para el diagnÃ³stico temprano de enfermedades en hojas de vid mediante visiÃ³n por computadora. Integra cinco modelos de Machine Learning y Deep Learning, una API desarrollada con FastAPI, un laboratorio de entrenamiento en Streamlit y una aplicaciÃ³n web moderna construida con Next.js.",
    imageUrl: "/projects/vineguard-ai.webp",
    imageAlt: "Captura de la plataforma VineGuard AI mostrando el diagnóstico de enfermedades en hojas de vid",
    githubUrl: "https://github.com/David42024/VineGuard-AI-Diagnostico-Uvas",
    liveUrl: "https://vine-guard-ai-diagnostico-uvas.vercel.app",
    featured: true,
    technologies: [
      { id: "db-vine-python", name: "Python", icon: "python", color: null },
      { id: "db-vine-fastapi", name: "FastAPI", icon: "fastapi", color: null },
      { id: "db-vine-next", name: "Next.js", icon: "nextjs", color: null },
      { id: "db-vine-react", name: "React", icon: "react", color: null },
      { id: "db-vine-tailwind", name: "Tailwind CSS", icon: "tailwindcss", color: null },
      { id: "db-vine-tensorflow", name: "TensorFlow", icon: "tensorflow", color: null },
      { id: "db-vine-streamlit", name: "Streamlit", icon: null, color: null },
      { id: "db-vine-sqlite", name: "SQLite", icon: "sqlite", color: null },
    ],
  },
  {
    id: "db-egresados-unt",
    slug: "egresados-unt",
    title: "Plataforma de Egresados UNT",
    summary: "Plataforma integral para bolsa laboral y gestiÃ³n de egresados.",
    description: "Sistema integral para la gestiÃ³n de egresados de la Universidad Nacional de Trujillo. Incluye bolsa laboral, gestiÃ³n de empresas, postulaciones, dashboards analÃ­ticos, reportes PDF, autenticaciÃ³n JWT y Google OAuth, desarrollado con una arquitectura moderna basada en Next.js y NestJS.",
    imageUrl: "/projects/egresados-unt.webp",
    imageAlt: "Captura del portal de seguimiento de egresados de la UNT",
    githubUrl: "https://github.com/David42024/EgresadosHub",
    liveUrl: "https://egresados-hub-web.vercel.app",
    featured: true,
    technologies: [
      { id: "db-egre-next", name: "Next.js", icon: "nextjs", color: null },
      { id: "db-egre-react", name: "React", icon: "react", color: null },
      { id: "db-egre-nest", name: "NestJS", icon: "nestjs", color: null },
      { id: "db-egre-ts", name: "TypeScript", icon: "typescript", color: null },
      { id: "db-egre-postgres", name: "PostgreSQL", icon: "postgresql", color: null },
      { id: "db-egre-redis", name: "Redis", icon: "redis", color: null },
      { id: "db-egre-tailwind", name: "Tailwind CSS", icon: "tailwindcss", color: null },
      { id: "db-egre-docker", name: "Docker", icon: "docker", color: null },
    ],
  },
  {
    id: "db-sihorarios-unt",
    slug: "sihorarios-unt",
    title: "SIHorarios UNT",
    summary: "GestiÃ³n y generaciÃ³n automÃ¡tica de horarios acadÃ©micos.",
    description: "Sistema web para la gestiÃ³n y generaciÃ³n automÃ¡tica de horarios acadÃ©micos de la Universidad Nacional de Trujillo. Incorpora un motor hÃ­brido de asignaciÃ³n, gestiÃ³n de docentes, cursos, aulas, reportes PDF, auditorÃ­a y control de usuarios mediante autenticaciÃ³n JWT.",
    imageUrl: "/projects/sihorarios-unt.webp",
    imageAlt: "Captura del sistema SIHORARIOS con la gestión de horarios académicos",
    githubUrl: "https://github.com/tato09salm/horariosUNT",
    liveUrl: "https://sihorarios.robertoqr.dev",
    featured: true,
    technologies: [
      { id: "db-sih-next", name: "Next.js", icon: "nextjs", color: null },
      { id: "db-sih-ts", name: "TypeScript", icon: "typescript", color: null },
      { id: "db-sih-node", name: "Node.js", icon: "nodejs", color: null },
      { id: "db-sih-postgres", name: "PostgreSQL", icon: "postgresql", color: null },
      { id: "db-sih-docker", name: "Docker", icon: "docker", color: null },
    ],
  },
  {
    id: "db-rosas-eternas-hakuks",
    slug: "rosas-eternas-hakuks",
    title: "Rosas Eternas Hakuks",
    summary: "Tienda virtual para la comercializaciÃ³n de arreglos florales.",
    description: "Tienda virtual desarrollada con Laravel, Vue e Inertia para la comercializaciÃ³n de arreglos florales. Integra almacenamiento de imÃ¡genes en Cloudinary, despliegue en Vercel y persistencia de datos mediante PostgreSQL alojado en Neon.",
    imageUrl: "/projects/rosas-eternas-hakuks.webp",
    imageAlt: "Captura de la tienda virtual Rosas Eternas mostrando el catálogo de arreglos florales",
    githubUrl: "https://github.com/David42024/rosaseternashakuks",
    liveUrl: "https://rosaseternashakuks-ldfo-orcin.vercel.app",
    featured: true,
    technologies: [
      { id: "db-rosas-laravel", name: "Laravel", icon: "laravel", color: null },
      { id: "db-rosas-php", name: "PHP", icon: "php", color: null },
      { id: "db-rosas-vue", name: "Vue.js", icon: "vuejs", color: null },
      { id: "db-rosas-vite", name: "Vite", icon: "vitejs", color: null },
      { id: "db-rosas-postgres", name: "PostgreSQL", icon: "postgresql", color: null },
      { id: "db-rosas-cloudinary", name: "Cloudinary", icon: null, color: null },
      { id: "db-rosas-docker", name: "Docker", icon: "docker", color: null },
    ],
  },
];

const certificates: PortfolioCertificate[] = [
  {
    id: "cv-microsoft-copilot",
    title: "Microsoft 365 Certified: Copilot and Agent Administration Fundamentals",
    issuer: "Microsoft",
    issueDate: "2026-09",
    credentialId: "8D42FD98E937EEB3",
    credentialUrl: null,
    imageUrl: null,
    imageAlt: null,
    skills: [],
  },
  {
    id: "cv-telecom-challenge",
    title: "Finalista Â· AI Telecom Challenge",
    issuer: "Universidad de Lima e Integratel PerÃº (Movistar)",
    issueDate: "2026-08",
    credentialUrl: "https://v.ulima.pe/3152cb4091255e98.pdf",
    imageUrl: null,
    imageAlt: null,
    skills: [],
  },
  {
    id: "cv-cis-demo-day",
    title: "Code & Impact: Demo Day CIS UNI Â· ParticipaciÃ³n con Valola",
    issuer: "IEEE Computational Intelligence Society Â· Universidad Nacional de IngenierÃ­a",
    issueDate: null,
    credentialUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7514093994323304448/",
    referenceLabel: "Ver publicaciÃ³n",
    imageUrl: null,
    imageAlt: null,
    skills: [],
  },
];

export async function getPortfolioProjects(featuredOnly = false): Promise<PortfolioProject[]> {
  let apiProjects: Project[] = [];
  try {
    const response = await api.getProjects();
    apiProjects = response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
  }

  const apiSlugs = new Set(apiProjects.map(({ slug }) => slug));
  const combined = [...projects.filter(({ slug }) => !apiSlugs.has(slug)), ...apiProjects];
  return featuredOnly ? combined.filter(({ featured }) => featured) : combined;
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | null> {
  const cvProject = projects.find((project) => project.slug === slug);
  try {
    const response = await api.getProjectBySlug(slug);
    return response.data ?? cvProject ?? null;
  } catch (error) {
    if (cvProject) return cvProject;
    console.error(`Error fetching project ${slug}:`, error);
    return null;
  }
}

export async function getPortfolioCertificates(): Promise<PortfolioCertificate[]> {
  try {
    const { data } = await api.getCertificates();
    const titles = new Set(data.map(({ title }) => title.trim().toLowerCase()));
    return [...certificates.filter(({ title }) => !titles.has(title.toLowerCase())), ...data];
  } catch (error) {
    console.error("Error fetching certificates:", error);
    return certificates;
  }
}






