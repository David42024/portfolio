import Link from "next/link";
import { getPortfolioProjects } from "@/services/portfolio";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { EmptyState } from "@/components/ui/EmptyState";


export async function ProjectsSection() {
  const projects = await getPortfolioProjects(true);

  return (
    <section id="projects" className="portfolio-section">
      <div className="container-custom">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Proyectos destacados</h2>
          <Link href="/projects" className="rounded-sm text-sm font-medium text-primary hover:underline focus-ring">
            Ver todos los proyectos <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
              </svg>
            }
            title="No hay proyectos disponibles."
            description="Cuando agregues proyectos destacados, aparecerán aquí."
          />
        )}

      </div>
    </section>
  );
}
