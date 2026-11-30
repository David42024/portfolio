import { api, SkillCategory } from "@/services/api";
import Image from "next/image";
import { deviconUrl } from "@/helpers/devicon";

const additionalSkills = [
  { title: "Automatización", names: ["n8n", "Power Apps", "Power Automate"] },
  { title: "Lenguajes", names: ["JavaScript", "C#", "PHP", "SQL"] },
  { title: "Datos", names: ["MySQL", "SQL Server", "MongoDB", "Qdrant", "Pinecone (básico)"] },
  { title: "Herramientas", names: ["GitHub", "Postman", "Streamlit", "Microsoft 365", "Google Workspace", "Canva"] },
];

async function getSkillsCategories(): Promise<SkillCategory[]> {
  try {
    const response = await api.getSkillsCategories();
    return response.data;
  } catch (error) {
    console.error("Error fetching skills:", error);
    return [];
  }
}

// CAMBIO: los porcentajes se agrupan en niveles (Básico/Intermedio/Avanzado)
// que se perciben menos arbitrarios; la info subyacente (level) no cambia.
function levelBadge(level: number): { label: string; className: string } {
  if (level >= 70) {
    return {
      label: "Avanzado",
      className: "text-primary bg-primary/10 border-primary/20",
    };
  }
  if (level >= 40) {
    return {
      label: "Intermedio",
      className: "text-muted-foreground bg-muted border-border",
    };
  }
  return {
    label: "Básico",
    className: "text-muted-foreground bg-muted border-border",
  };
}

export async function SkillsSection() {
  const categories = await getSkillsCategories();
  const listedSkills = new Set(categories.flatMap(({ skills }) => skills.map(({ name }) => name.toLowerCase())));
  const extraGroups = additionalSkills
    .map(({ title, names }) => ({ title, names: names.filter((name) => !listedSkills.has(name.toLowerCase())) }))
    .filter(({ names }) => names.length > 0);
  return (
    <section id="skills" className="portfolio-section border-t border-border">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-7 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tecnologías y herramientas
          </h2>
        </div>

        {/* CAMBIO: grid → columnas CSS (masonry) para que las categorías
            pequeñas no dejen huecos verticales desproporcionados. */}
        {categories.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
            {categories.map((category, index) => (
              <SkillCategoryCard
                key={category.id}
                category={category}
                index={index}
              />
            ))}
          </div>
        ) : null}
        {extraGroups.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {extraGroups.map(({ title, names }) => (
              <div key={title} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-semibold">{title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {names.map((name) => (
                    <li key={name} className="rounded-md bg-muted px-2 py-1 text-sm text-muted-foreground">{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SkillCategoryCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  return (
    <div
      className="p-6 rounded-xl border border-border bg-card animate-fade-in mb-8 break-inside-avoid"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary" />
        {category.name}
      </h3>

      <div className="space-y-3">
        {category.skills.map((skill) => {
          const badge = levelBadge(skill.level);
          return (
            <div
              key={skill.id}
              className="flex items-center gap-2.5 py-2 px-3 rounded-lg border border-border/60 bg-background/40"
            >
              {deviconUrl(skill.icon) && (
                <Image
                  src={deviconUrl(skill.icon)!}
                  alt={skill.name}
                  width={18}
                  height={18}
                  unoptimized
                  className={`shrink-0 ${skill.icon === "express" ? "dark:filter dark:invert" : ""}`}
                />
              )}
              <span className="text-sm font-medium truncate">
                {skill.name}
              </span>
              <span
                className={`ml-auto shrink-0 inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-medium ${badge.className}`}
              >
                {badge.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
