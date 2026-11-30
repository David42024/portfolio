const activities = [
  {
    name: "INCUBUNT",
    role: "Miembro del área de TI",
    period: "Desde febrero de 2026",
    description: "Desarrollo de sistemas y soporte técnico para un proyecto universitario de gestión.",
    href: "https://www.linkedin.com/company/incubunt-centro-universitario-innovaci%C3%B3n-y-formaci%C3%B3n-empresarial/",
  },
  {
    name: "LideraData UNT",
    role: "Miembro de la comunidad",
    description: "Participo desde la etapa inicial de la comunidad.",
    href: "https://www.linkedin.com/company/lideradata-unt/posts/",
  },
  {
    name: "VUNT",
    role: "Voluntariado universitario",
    period: "Desde noviembre de 2025",
    description: "Participo en programas ambientales y de bienestar animal.",
    href: "https://www.linkedin.com/company/voluntariadount/",
  },
];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="portfolio-section border-t border-border bg-card/40">
      <div className="container-custom">
        <h2 id="about-title" className="text-3xl font-bold tracking-tight sm:text-4xl">Sobre mí</h2>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <p className="leading-relaxed text-muted-foreground">
              Soy David Adrian Lucano Nieves, de Trujillo, Perú. En mis proyectos académicos trabajo con aplicaciones web, APIs y agentes de IA. Me interesa el desarrollo backend y la automatización de procesos.
            </p>
            <div className="mt-6 border-t border-border pt-6">
              <h3 className="font-semibold">Formación académica</h3>
              <p className="mt-2">Ingeniería de Sistemas · Universidad Nacional de Trujillo</p>
              <p className="mt-1 text-sm text-muted-foreground">2023 – actualidad · 8.º ciclo · Décimo superior</p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h3 className="font-semibold">Idiomas</h3>
            <p className="mt-2 text-muted-foreground">Español nativo · Inglés B1</p>
            <div className="mt-6 border-t border-border pt-6">
              <h3 className="font-semibold">Habilidades interpersonales</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Pensamiento analítico, resolución de problemas, adaptabilidad, trabajo en equipo y comunicación efectiva.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function UniversityActivities() {
  return (
    <div>
      <h3 className="text-xl font-semibold">Participación universitaria</h3>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {activities.map(({ name, role, period, description, href }) => (
          <li key={name} className="rounded-xl border border-border bg-card p-6">
            <a href={href} target="_blank" rel="noopener noreferrer" className="rounded font-semibold text-primary hover:underline focus-ring">
              {name}
            </a>
            <p className="mt-2 text-sm font-medium">{role}</p>
            {period && <p className="mt-1 text-sm text-muted-foreground">{period}</p>}
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
