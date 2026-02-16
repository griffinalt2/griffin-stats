import { mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'generated');

async function main() {
  await mkdir(outDir, { recursive: true });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
