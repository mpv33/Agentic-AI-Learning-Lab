import path from 'node:path';
import { fileURLToPath } from 'node:url';

const libDir = path.dirname(fileURLToPath(import.meta.url));

/** Repository root (parent of `lib/`). */
export const projectRoot = path.resolve(libDir, '..');

/** Resolve a file under `data/`. */
export function dataFile(...segments) {
  return path.join(projectRoot, 'data', ...segments);
}