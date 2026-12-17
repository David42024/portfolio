import { getPortfolioCertificates, type PortfolioCertificate } from "@/services/portfolio";
import Image from "next/image";
import { EmptyState } from "@/components/ui/EmptyState";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("es-PE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function CertificatesSection() {
  const certificates = await getPortfolioCertificates();

  return (
    <section
      id="certificates"
      className="portfolio-section border-t border-border bg-card/40"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="mb-7 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Certificados y logros
          </h2>
        </div>

        {/* Certificates Grid */}
        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                index={index}
              />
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
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
            }
            title="No hay certificados disponibles."
            description="Cuando agregues certificaciones, aparecerán aquí."
          />
        )}
      </div>
    </section>
  );
}

function CertificateCard({
  certificate,
  index,
}: {
  certificate: PortfolioCertificate;
  index: number;
}) {
  return (
    <article
      className="group p-6 rounded-xl border border-border bg-card card-hover animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image / Icon */}
      {certificate.imageUrl ? (
        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted mb-4">
          <Image
            src={certificate.imageUrl}
            alt={certificate.imageAlt || `Certificado: ${certificate.title}`}
            fill
            unoptimized={!certificate.imageUrl.startsWith("/")}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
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
            className="text-primary"
          >
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
          </svg>
        </div>
      )}

      {/* Content */}
      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
        {certificate.title}
      </h3>

      <p className="text-muted-foreground mt-1">{certificate.issuer}</p>

      {certificate.issueDate && (
        <p className="text-sm text-muted-foreground mt-2">
          <time dateTime={certificate.issueDate}>{formatDate(certificate.issueDate)}</time>
        </p>
      )}
      {certificate.credentialId && (
        <p className="text-sm text-muted-foreground mt-2">
          ID de credencial <span className="font-mono break-all">{certificate.credentialId}</span>
        </p>
      )}

      {/* Skills */}
      {certificate.skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {certificate.skills.map((skill) => (
            <span
              key={skill.id}
              className="px-2 py-0.5 text-xs rounded bg-muted text-muted-foreground"
            >
              {skill.name}
            </span>
          ))}
        </div>
      )}

      {/* Credential Link */}
      {certificate.credentialUrl && (
        <a
          href={certificate.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-4 text-sm text-primary hover:underline"
        >
          {certificate.referenceLabel ?? "Ver credencial"}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" x2="21" y1="14" y2="3" />
          </svg>
        </a>
      )}
    </article>
  );
}
