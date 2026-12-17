import fs from 'node:fs/promises';
import path from 'node:path';

const cwd = process.cwd();
const root = await fs.access(path.join(cwd, 'apps/backend/prisma/seed-data.json')).then(() => cwd).catch(() => path.resolve(cwd, '../..'));
const seedPath = path.join(root, 'apps/backend/prisma/seed-data.json');
const publicDir = path.join(root, 'apps/frontend/public');

const raw = await fs.readFile(seedPath, 'utf8');
const seed = JSON.parse(raw.replace(/^\uFEFF/, ''));
const items = [
  ...seed.projects.map((p) => ({ type: 'project', id: p.slug, url: p.imageUrl, alt: p.imageAlt })),
  ...seed.certificates.map((c) => ({ type: 'certificate', id: c.title, url: c.imageUrl, alt: c.imageAlt })),
].filter((x) => x.url);

const errors = [];
const warnings = [];

for (const item of items) {
  const url = item.url;
  if (typeof url !== 'string') continue;

  if (/^https?:\/\//i.test(url)) {
    warnings.push('[WARN] ' + item.type + ':' + item.id + ' usa URL remota (' + url + '). Se recomienda asset local en public/.');
    continue;
  }
  if (!url.startsWith('/')) {
    errors.push('[ERROR] ' + item.type + ':' + item.id + ' imageUrl debe ser ruta absoluta desde public/ (ej. /projects/x.webp). Recibido: ' + url);
    continue;
  }

  const diskPath = path.join(publicDir, url.replace(/^\/+/, ''));
  try {
    await fs.access(diskPath);
  } catch {
    errors.push('[ERROR] ' + item.type + ':' + item.id + ' referencia ' + url + ' pero no existe ' + path.relative(root, diskPath));
  }

  const ext = path.extname(url).toLowerCase();
  if (!['.webp', '.avif', '.svg'].includes(ext)) {
    warnings.push('[WARN] ' + item.type + ':' + item.id + ' usa ' + (ext || 'sin extension') + ' (' + url + '). Recomendado: .webp/.avif.');
  }

  const name = path.basename(url);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+$/.test(name)) {
    warnings.push('[WARN] ' + item.type + ':' + item.id + ' nombre no normalizado (' + name + '). Recomendado: kebab-case estable.');
  }

  if (item.type === 'project') {
    const base = path.basename(url, ext);
    if (base !== item.id && !base.startsWith(item.id + '-v')) {
      warnings.push('[WARN] project:' + item.id + ' nombre de archivo \"' + base + '\" no coincide con slug \"' + item.id + '\".');
    }
    if (!item.alt) {
      warnings.push('[WARN] project:' + item.id + ' no tiene imageAlt (accesibilidad/SEO).');
    }
  }
}

for (const w of warnings) console.warn(w);
for (const e of errors) console.error(e);
console.log('\nResumen imagenes: ' + errors.length + ' error(es), ' + warnings.length + ' aviso(s).');
process.exit(errors.length > 0 ? 1 : 0);



