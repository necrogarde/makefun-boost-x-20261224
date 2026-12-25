// make.fun boost bounty entry program: it copies POSTS.json from this repository to the output directory
// and exits 0. That is the whole job — the house reads POSTS.json from the repository itself and the posts
// from X, so nothing this file writes is scored. Node standard library only: no network, no clock, and no
// files read or written outside the two directories the run names.
//
// MAKEFUN_BOT_DIR points at the repository (default /bot in the grader's container),
// MAKEFUN_OUTPUT_DIR at the destination (default /output). Outside the container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(destinationDir, { recursive: true });

try {
  copyFileSync(join(sourceDir, 'POSTS.json'), join(destinationDir, 'POSTS.json'));
} catch (error) {
  console.error(
    `POSTS.json could not be copied from ${sourceDir} to ${destinationDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
