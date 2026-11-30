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
    id: "cv-nexa",
    slug: "nexa",
    title: "NEXA",
    summary: "Recomendador de ofertas para asesores de Movistar.",
    description: "Finalista de la hackathon AI Telecom Challenge, organizada por la Universidad de Lima e Integratel Perú (Movistar) en agosto de 2026. Desarrollé la interfaz y el motor del MVP para asesores comerciales con los datos, indicadores y reglas de negocio proporcionados. NEXA recomienda la siguiente mejor oferta (NBO), explica cada recomendación con SHAP, genera guiones de venta con IA y permite seguir la gestión hasta la venta.",
    imageUrl: "/portfolio/nexa.webp",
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
    description: "Sistema que permite consultar inventario, finanzas, proveedores y marketing a través de WhatsApp Business API. Integra agentes de IA con n8n, FastAPI, PostgreSQL, Redis, Qdrant y GPT-4. Presentado en Code & Impact: Demo Day CIS UNI.",
    imageUrl: "/portfolio/valola.webp",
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
    skills: [],
  },
  {
    id: "cv-telecom-challenge",
    title: "Finalista · AI Telecom Challenge",
    issuer: "Universidad de Lima e Integratel Perú (Movistar)",
    issueDate: "2026-08",
    credentialUrl: "https://v.ulima.pe/3152cb4091255e98.pdf",
    imageUrl: null,
    skills: [],
  },
  {
    id: "cv-cis-demo-day",
    title: "Code & Impact: Demo Day CIS UNI · Participación con Valola",
    issuer: "IEEE Computational Intelligence Society · Universidad Nacional de Ingeniería",
    issueDate: null,
    credentialUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7514093994323304448/",
    referenceLabel: "Ver publicación",
    imageUrl: null,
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
