import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

/**
 * Optimiza imágenes de proyectos/certificados.
 * - Genera .webp (max 1600px ancho) junto al original
 * - No toma capturas: solo procesa archivos ya guardados
 *
 * Uso: node scripts/optimize-images.mjs [--dir apps/frontend/public/projects]
 */
const args = process.argv.slice(2);
const dirArgIdx = args.indexOf('--dir');
const dirRel = dirArgIdx >= 0 ? args[dirArgIdx + 1] : 'apps/frontend/public/projects';
const removeOriginal = args.includes('--remove-original');

const dir = path.resolve(dirRel);
const entries = await fs.readdir(dir);
const files = entries.filter((f) => /\.(png|jpe?g)$/i.test(f));

if (files.length === 0) {
  console.log(`No hay imágenes PNG/JPG para optimizar en ${dirRel}`);
  process.exit(0);
}

for (const file of files) {
  const input = path.join(dir, file);
  const base = file.replace(/\.(png|jpe?g)$/i, '');
  const out = path.join(dir, `${base}.webp`);

  const meta = await sharp(input).metadata();
  const width = meta.width && meta.width > 1600 ? 1600 : undefined;
  let pipeline = sharp(input).rotate();
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  await pipeline.webp({ quality: 80, effort: 4 }).toFile(out);

  const inStat = await fs.stat(input);
  const outStat = await fs.stat(out);
  const saving = ((1 - outStat.size / inStat.size) * 100).toFixed(1);
  console.log(`? ${file} ${(inStat.size / 1024).toFixed(1)}KB -> ${base}.webp ${(outStat.size / 1024).toFixed(1)}KB (-${saving}%)`);

  if (removeOriginal) {
    await fs.unlink(input);
    console.log(`  eliminado original: ${file}`);
  }
}
