import { mkdirSync, cpSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

// The maker and the grader both assemble the exact same static entry.
const limits: DossierCaps = {
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

function packageEntry(destination: string) {
  mkdirSync(destination, { recursive: true });
  for (const directory of ['game', 'screenshots']) {
    const source = resolve(import.meta.dirname, directory);
    cpSync(source, resolve(destination, directory), { recursive: true });
  }

  // A reused output folder can contain an old cover that sorts before ours.
  const images = readdirSync(resolve(destination, 'screenshots')).sort();
  if (images.length !== 4 || images.some(name => !name.endsWith('.jpg'))) {
    throw new Error('Expected exactly four JPEGs in the screenshots folder.');
  }
  const dossier = buildDossier(destination, limits);
  if (dossier.byteLength > 1_572_864) {
    throw new Error('The dossier exceeds the 1.5 MiB entry limit.');
  }
  writeFileSync(resolve(destination, 'dossier.json'), dossier);
}

packageEntry(process.env.MAKEFUN_OUTPUT_DIR || '/output');
