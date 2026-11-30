import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden pt-[4.25rem]">
      <div className="container-custom">
        <div className="grid items-center gap-3 pb-4 pt-12 md:grid-cols-[1.1fr_0.9fr] md:gap-6 md:pb-5 md:pt-6">
          <div className="relative z-10 md:py-12">
            <p className="border-l-2 border-primary pl-3 font-mono text-xs uppercase tracking-[0.14em] text-primary sm:text-sm">
              Ingeniería de Sistemas · UNT
            </p>
            <h1 id="hero-title" className="mt-5 text-[clamp(2.6rem,7vw,5.65rem)] font-bold leading-[0.98] tracking-[-0.065em]">
              David Lucano
            </h1>
            <p className="mt-4 text-[clamp(1.6rem,3.7vw,3.05rem)] font-semibold leading-tight tracking-[-0.045em]">
              Backend y automatización
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              APIs, aplicaciones web y agentes de IA.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="#projects"
                className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-ring"
              >
                Ver proyectos <span aria-hidden="true" className="ml-1">↗</span>
              </Link>
              <Link
                href="#contact"
                className="rounded-sm py-2 text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:text-primary focus-ring"
              >
                Contactar
              </Link>
            </div>
          </div>

          <div className="relative mx-auto my-5 w-full max-w-[28rem] md:my-8">
            <div aria-hidden="true" className="hero-grid absolute -inset-6 md:-inset-12" />
            <div className="relative aspect-[6/5] overflow-hidden rounded-xl border border-primary/35 bg-card shadow-[0_16px_48px_-22px_hsl(var(--primary)/0.45)]">
              <Image
                src="/portfolio/backend-stack.webp"
                alt="Servidor físico iluminado con luz azul"
                fill
                priority
                unoptimized
                sizes="(min-width: 768px) 448px, 100vw"
                className="object-cover object-[35%_center]"
              />
            </div>
          </div>
        </div>

        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-4 text-sm text-muted-foreground sm:divide-x sm:divide-border">
          <li className="flex items-center gap-2">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4 text-primary">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Trujillo, Perú
          </li>
          <li className="flex items-center gap-2 sm:pl-5">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4 text-primary">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18" />
            </svg>
            Disponible para prácticas preprofesionales
          </li>
        </ul>
      </div>
    </section>
  );
}
