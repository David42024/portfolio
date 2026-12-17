# Portfolio Monorepo

Portfolio personal construido como monorepo con **frontend en Next.js 14** y **API en Express**, orquestados con **Turborepo** y npm workspaces. La base de datos es **PostgreSQL** (Supabase en producciÃ³n) y las imÃ¡genes del portafolio se sirven como archivos estÃ¡ticos desde `apps/frontend/public/`.

## Stack

| Capa | TecnologÃ­as |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript, Prisma 7, Zod |
| Base de datos | PostgreSQL (local con Docker/Postgres o Supabase en producciÃ³n) |
| Cache / rate-limit | Redis (opcional; la API degrada sin Ã©l) |
| ImÃ¡genes | Archivos estÃ¡ticos en `public/` (proyectos), Devicon CDN (iconos de tecnologÃ­as) |
| OrquestaciÃ³n | Turborepo + npm workspaces |
| CI / Backup | GitHub Actions, Cloudflare R2 |

## Estructura del proyecto

```
portfolio/
â”œâ”€â”€ apps/
â”‚   â”œâ”€â”€ frontend/              # Next.js 14 (App Router)
â”‚   â””â”€â”€ backend/               # API Express + Prisma
â”‚       â”œâ”€â”€ api/index.ts       # Entrada serverless para Vercel
â”‚       â”œâ”€â”€ prisma/
â”‚       â”‚   â”œâ”€â”€ schema.prisma  # Esquema de la base de datos
â”‚       â”‚   â”œâ”€â”€ seed-data.json # Datos editables (proyectos, skills, etc.)
â”‚       â”‚   â””â”€â”€ seed.ts        # Lee seed-data.json y puebla la BD
â”‚       â””â”€â”€ src/               # Rutas, controladores, repositorios, config
â”œâ”€â”€ scripts/                   # Utilidades (backup, guardas anti-borrado)
â”œâ”€â”€ .github/workflows/         # CI/CD y backup semanal a R2
â”œâ”€â”€ package.json               # Scripts raÃ­z del monorepo
â””â”€â”€ turbo.json
```

## Requisitos

- Node.js **>= 18** (npm 10 recomendado)
- PostgreSQL local (o una base en Supabase para producciÃ³n)
- Opcional: Redis, cuenta Resend

## ConfiguraciÃ³n

### Backend

Copia y ajusta `apps/backend/.env.example` â†’ `.env`:

```
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://usuario:clave@localhost:5432/portfolio-tests
DIRECT_URL=postgresql://usuario:clave@localhost:5432/portfolio-tests
CORS_ORIGIN=http://localhost:3000
FRONTEND_URL=http://localhost:3000
REVALIDATE_SECRET=tu_secret_revalidate

# Resend (opcional, para el formulario de contacto)
RESEND_API_KEY=
CONTACT_EMAIL=
CONTACT_EMAIL_FROM="Portfolio <onboarding@resend.dev>"

# Rate limiting de /api/v1/contact (opcional)
CONTACT_RATE_LIMIT_REQUESTS=5
CONTACT_RATE_LIMIT_WINDOW=3600000

# Redis (opcional; vacÃ­o = la API degrada sin cachÃ©)
REDIS_URL=
```

> **DATABASE_URL vs DIRECT_URL**: el runtime y el seed usan `DATABASE_URL`. Para migraciones con `prisma migrate`, Prisma usa `DIRECT_URL`. Con Supabase: usa el **transaction pooler (6543)** en `DATABASE_URL` y el **session pooler (5432)** en `DIRECT_URL`, ambos con `?sslmode=require`.

### Frontend

Copia `apps/frontend/.env.example` â†’ `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
REVALIDATE_SECRET=tu_secret_revalidate
```

## InstalaciÃ³n

```bash
npm install
```

## Desarrollo

```bash
npm run dev                 # Frontend (3000) + Backend (4000)
```

| App | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend (API) | http://localhost:4000/api/v1 |

## Base de datos y datos de contenido

Los datos del portfolio (proyectos, skills, certificados, experiencia, tecnologÃ­as) viven en un **archivo JSON editable**: `apps/backend/prisma/seed-data.json`. No necesitas panel de administraciÃ³n.

```jsonc
// seed-data.json â€” ejemplo
{
  "projects": [
    {
      "slug": "api-ecommerce",
      "title": "API E-Commerce",
      "description": "DescripciÃ³n del proyecto.",
      "imageUrl": "https://res.cloudinary.com/tu-cloud/image/upload/portfolio/projects/ecommerce-api.jpg",
      "githubUrl": "https://github.com/tuusuario/ecommerce-api",
      "liveUrl": "https://demo.com",
      "featured": true,
      "technologies": ["Node.js", "TypeScript", "Express"]
    }
  ]
}
```

Las relaciones se conectan **por nombre** (arrays `technologies` / `skills`), que deben coincidir exactamente con las entradas definidas en el mismo archivo.

### Aplicar cambios

El seed borra todo y lo recrea desde el JSON. Para la base local:

```bash
cd apps/backend
npm run db:seed
```

Para **Supabase (producciÃ³n)** usa la URL del session pooler:

```bash
cd apps/backend
$env:DATABASE_URL="postgresql://postgres.qpuaqnuedkcxebkivytp:TUCLAVE@aws-1-us-west-2.pooler.supabase.com:5432/postgres?sslmode=require"
npm run db:seed
```

### Migraciones

```bash
npm run db:migrate        # prisma migrate dev (crea/ejecuta migraciones)
npm run db:migrate:prod   # prisma migrate deploy (producciÃ³n)
```

> âš ï¸ `db:push` y `db:reset` pasan por `scripts/guard-prod-db.mjs`, que **bloquea** su ejecuciÃ³n si `DATABASE_URL` apunta a producciÃ³n. No fuerces estos comandos contra Supabase.

## Scripts del monorepo

| Comando | DescripciÃ³n |
|---|---|
| `npm run dev` | Frontend + backend en desarrollo |
| `npm run build` / `start` | Build / start de producciÃ³n |
| `npm run lint` | Lint en todos los workspaces |
| `npm test` | Tests (backend: 24 tests con Vitest + Supertest) |
| `npm run db:seed` | Poblar la BD desde `seed-data.json` |
| `npm run db:migrate` | Migraciones de desarrollo |
| `npm run db:backup` | Dump local de la BD (PowerShell) |

## Despliegue en Vercel

Dos proyectos en Vercel apuntando a este repo:

1. **`api`** â€” root `apps/backend`, framework *Other*, build `npm install && prisma generate`, entry `api/index.ts`.
2. **`frontend`** â€” root `apps/frontend`, Next.js.

### Variables de entorno en Vercel

**Backend (`api`)**

| Variable | Valor |
|---|---|
| `DATABASE_URL` | Supabase transaction pooler (6543) con `?sslmode=require` |
| `DIRECT_URL` | Supabase session pooler (5432) con `?sslmode=require` |
| `CORS_ORIGIN` | URL del frontend en Vercel |
| `FRONTEND_URL` | URL del frontend en Vercel |
| `REVALIDATE_SECRET` | Secreto compartido (opcional) |
| `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_EMAIL_FROM` | Opcionales (formulario de contacto) |

**Frontend**

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL de la API desplegada (ej. `https://tu-api.vercel.app/api/v1`) |

## Backup automÃ¡tico (GitHub Actions + Cloudflare R2)

El workflow `.github/workflows/backup.yml` genera un dump de la BD (`pg_dump`) y lo sube a **Cloudflare R2** cada **domingo 03:00 UTC**, con retenciÃ³n de 8 semanas. Puedes ejecutarlo manualmente desde *Actions*.

Requiere estos **secrets en GitHub** (*Settings â†’ Secrets and variables â†’ Actions*):

| Secret | DescripciÃ³n |
|---|---|
| `DATABASE_URL` | URL de Supabase **session pooler (5432)** con `?sslmode=require` (para `pg_dump`) |
| `R2_ACCOUNT_ID` | Account ID de Cloudflare |
| `R2_ACCESS_KEY_ID` | Access Key ID del token R2 |
| `R2_SECRET_ACCESS_KEY` | Secret Access Key del token R2 |
| `R2_BUCKET` | Nombre del bucket R2 (ej. `portfolio-backups`) |

## ImÃ¡genes

- **Proyectos y certificados (imÃ¡genes estÃ¡ticas, sin capturas automÃ¡ticas)**:
  - Guarda la imagen ya preparada en `apps/frontend/public/projects/` (una por proyecto). No se generan screenshots en build/runtime.
  - Nombre estable por slug: `mi-proyecto.webp`. Si reemplazas la imagen manteniendo nombre, usa versiÃ³n (`mi-proyecto-v2.webp`) para controlar cachÃ©.
  - Optimiza antes de commitear (WebP/AVIF, mÃ¡x. 1600px de ancho): `npm run images:optimize --workspace=apps/frontend` (o `node scripts/optimize-images.mjs --dir apps/frontend/public/projects`).
  - Referencia la ruta en `imageUrl` de `seed-data.json` (ej. `/projects/mi-proyecto.webp`) y agrega `imageAlt` descriptivo (accesibilidad/SEO).
  - Valida referencias/nombres/alt: `npm run images:check --workspace=apps/frontend`.
  - Fuente de verdad del contenido: BD (seed en `apps/backend/prisma/seed-data.json`). La UI solo renderiza; el fallback local de `apps/frontend/src/services/portfolio.ts` es solo para desarrollo offline y debe mantenerse sincronizado.
  - DespuÃ©s de cambiar `seed-data.json`, aplica: `npm run db:seed` (local) o `npm run db:seed:prod` (producciÃ³n). Para el nuevo campo `imageAlt` en BD: aplicar migraciÃ³n (`apps/backend/prisma/migrations/20261217000000_add_image_alt`).
- **Iconos de tecnologÃ­as**: CDN de Devicon, resuelto por `apps/frontend/src/helpers/devicon.ts` (incluye casos especiales como `graphql` y `aws`). Si un icono no existe en Devicon, usa `"icon": null` en el JSON.

