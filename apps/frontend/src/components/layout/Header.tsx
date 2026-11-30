"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { MobileMenu } from "./MobileMenu";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/#about", label: "Sobre mí" },
  { href: "/#projects", label: "Proyectos" },
  { href: "/#experience", label: "Trayectoria" },
  { href: "/#certificates", label: "Certificados" },
  { href: "/#skills", label: "Tecnologías" },
  { href: "/#contact", label: "Contacto" },
];

const desktopNavItems = navItems.filter(({ href }) =>
  ["/#about", "/#projects", "/#experience", "/#contact"].includes(href)
);

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // CAMBIO: scroll-spy para resaltar la sección activa del nav en lugar de
  // depender solo de la ruta (que nunca marcaba las secciones por hash).
  useEffect(() => {
    const sectionIds = navItems.map(({ href }) => href === "/" ? "hero" : href.slice(2));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Cerrar menú móvil al cambiar de ruta
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container-custom">
          <nav aria-label="Navegación principal" className="flex h-16 items-center justify-between gap-3">
            {/* Logo */}
            <Link
              href="/"
              className="group flex items-center gap-2 focus-ring rounded-lg"
              onClick={ handleHomeClick }
            >
              <span aria-hidden="true" className="brand-mark grid h-7 w-10 place-items-center rounded-md border border-primary/70 font-mono text-sm font-medium text-primary">
                <span>DL</span>
              </span>
              <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-foreground sm:text-base">David Lucano</span>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden items-center gap-1 lg:flex">
              {desktopNavItems.map((item) => {
                const itemId = item.href.slice(2);
                const isActive = pathname === "/" ? activeSection === itemId : itemId === "projects" && pathname.startsWith("/projects");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={`group relative px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus-ring ${
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.label}
                      {/* Línea animada: aparece en hover y es persistente en activo */}
                      <span
                        className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary transition-transform duration-300 origin-left ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              {/* Language Toggle */}
              <div className="hidden sm:block"><LanguageToggle /></div>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Resume Button - Desktop */}
              <Link
                href="/files/resume.pdf"
                target="_blank"
                className="hidden items-center gap-2 rounded-md border border-primary/55 px-3 py-2 text-sm font-medium transition-colors hover:bg-primary/10 focus-ring md:flex"
                download
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                Descargar CV
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="rounded-md p-2 transition-colors hover:bg-muted focus-ring lg:hidden"
                aria-label="Abrir menú"
                aria-expanded={isMobileMenuOpen}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={navItems}
      />
    </>
  );
}
