// make.fun boost bounty entry program: it validates this repository's POSTS.json and copies it to the output
// directory, then exits 0. That is the whole job — the house reads POSTS.json from the repository itself and the
// posts from X, so nothing this file writes is scored. Validation only: a malformed list fails with exit 1 and a
// clear message instead of handing the grader a list it would refuse anyway. Node standard library only: no
// network, no clock, no files read or written outside the two directories the run names, and the same bytes out
// on every run.
//
// MAKEFUN_BOT_DIR points at the repository (default /bot in the grader's container),
// MAKEFUN_OUTPUT_DIR at the destination (default /output). Outside the container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourceFile = join(sourceDir, 'POSTS.json');

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

// Validate before copying: the list must be 1 to 4 X status addresses.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourceFile, 'utf8'));
} catch (error) {
  fail(`POSTS.json could not be read from ${sourceDir}: ${(error as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must hold a "posts" array of 1 to 4 entries, found: ${JSON.stringify(posts)}`);
}
for (const [index, post] of posts.entries()) {
  if (typeof post !== 'string' || !post.startsWith('https://x.com/')) {
    fail(`POSTS.json entry ${index} must be a string starting with https://x.com/ : ${JSON.stringify(post)}`);
  }
}

mkdirSync(destinationDir, { recursive: true });

try {
  copyFileSync(sourceFile, join(destinationDir, 'POSTS.json'));
} catch (error) {
  fail(`POSTS.json could not be copied to ${destinationDir}: ${(error as Error).message}`);
}
