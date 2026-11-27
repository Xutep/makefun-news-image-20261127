// SPDX-License-Identifier: MIT
// make.fun news-image-20261127 entry (Node 22, standard library only).
// The entry image sits beside this file as entry.png (a JPEG, 1024x1024,
// under the 1 MiB cap); the program copies it to /output/entry.png.
// It draws nothing and fetches nothing: the grader runs with no network.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// The gate tells PNG from JPEG by first bytes: this entry is a JPEG,
// so its first two bytes must be 0xFF 0xD8.
const head = readFileSync(target, { start: 0, end: 1 });
if (head[0] !== 0xff || head[1] !== 0xd8) {
  throw new Error('entry.png is not a JPEG');
}

const size = statSync(target).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry.png has unexpected size ${size}`);
}
console.log(`wrote ${target} (${size} bytes)`);
