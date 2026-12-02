import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Entry point for the post-x entry: copy POST.json (the X post's address)
// into the output directory. The house reads the post itself.
const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');
mkdirSync(out, { recursive: true });
const postPath = join(here, 'POST.json');
// Fail loudly on a malformed POST.json instead of copying garbage.
JSON.parse(readFileSync(postPath, 'utf8'));
copyFileSync(postPath, join(out, 'POST.json'));
