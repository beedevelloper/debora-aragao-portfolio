/**
 * Pipeline de imagens
 * -------------------
 * Lê TODAS as fotos de `photos-originais/`, aplica recortes opcionais
 * (scripts/crops.json), gera versões WebP em vários tamanhos em `public/images/`
 * e escreve `src/data/imageManifest.json` (largura, altura e tamanhos de cada foto).
 *
 * Uso:  npm run images
 *
 * Para adicionar uma foto nova: coloque o arquivo em `photos-originais/`,
 * rode `npm run images` e use o nome do arquivo (sem extensão) no código/dados.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE_DIR = path.join(ROOT, 'photos-originais');
const OUTPUT_DIR = path.join(ROOT, 'public', 'images');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'imageManifest.json');
const CROPS_PATH = path.join(ROOT, 'scripts', 'crops.json');

const TARGET_WIDTHS = [480, 800, 1200, 1600, 1920]; // larguras geradas (nunca amplia a foto)
const MAX_WIDTH = 1920;
const WEBP_QUALITY = 80;
const VALID_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function readCrops() {
  try {
    return JSON.parse(await fs.readFile(CROPS_PATH, 'utf8'));
  } catch {
    return {};
  }
}

async function cleanOutput() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  for (const file of await fs.readdir(OUTPUT_DIR)) {
    if (file.endsWith('.webp')) await fs.unlink(path.join(OUTPUT_DIR, file));
  }
}

/** Larguras finais: as de TARGET_WIDTHS menores que a foto + a própria largura (limitada a MAX_WIDTH). */
function buildWidths(naturalWidth) {
  const largest = Math.min(naturalWidth, MAX_WIDTH);
  const smaller = TARGET_WIDTHS.filter((w) => w < largest);
  return [...smaller, largest];
}

async function processPhoto(file, crops) {
  const name = path.parse(file).name;
  let buffer = await sharp(path.join(SOURCE_DIR, file)).rotate().toBuffer();

  const crop = crops[file];
  if (crop) {
    const { width, height } = await sharp(buffer).metadata();
    buffer = await sharp(buffer)
      .extract({
        left: Math.round(crop.left * width),
        top: Math.round(crop.top * height),
        width: Math.round(crop.width * width),
        height: Math.round(crop.height * height),
      })
      .toBuffer();
  }

  const { width, height } = await sharp(buffer).metadata();
  const widths = buildWidths(width);

  for (const w of widths) {
    await sharp(buffer)
      .resize({ width: w })
      .webp({ quality: WEBP_QUALITY })
      .toFile(path.join(OUTPUT_DIR, `${name}-${w}.webp`));
  }

  return [name, { width, height, widths }];
}

async function main() {
  const crops = await readCrops();
  const files = (await fs.readdir(SOURCE_DIR))
    .filter((f) => VALID_EXTENSIONS.has(path.extname(f).toLowerCase()))
    .sort();

  await cleanOutput();

  const manifest = {};
  for (const file of files) {
    const [name, meta] = await processPhoto(file, crops);
    manifest[name] = meta;
    console.log(`✓ ${name}  ${meta.width}×${meta.height}  [${meta.widths.join(', ')}]`);
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`\n${files.length} fotos processadas → public/images/ e src/data/imageManifest.json`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
