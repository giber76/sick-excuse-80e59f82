// One Line: The Funniest Excuse for Calling in Sick
// Node standard library only. The joke lives in entry.txt beside this
// file; running the program copies those exact bytes to
// /output/entry.txt, which is the single text the pairwise judge reads.
//
// The line was picked from a dozen candidates (smartwatch logging a
// fever as a workout, a pillow promoted to manager denying leave, a
// thermometer backing out of the room) because it is the most visual
// and the most sick-specific: the immune system itself has organized,
// the fever is recruiting, and the whole protest is staged at the
// bedroom door with tiny signs. The punchline lands last, in one word.
//
// Gate: UTF-8, 1 to 160 characters, not only whitespace, one line.
// This program refuses to emit anything outside that gate, so a bad
// future edit fails loudly here instead of scoring Valid = 0.
//
// Local run (MAKEFUN_OUTPUT_DIR stands in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryUrl = new URL('./entry.txt', import.meta.url);
const excuse = readFileSync(entryUrl, 'utf8');

// Count code points rather than UTF-16 units so the 160-character
// limit is measured the way a reader counts characters.
const length = [...excuse].length;
if (length < 1 || length > 160) {
  throw new Error(`excuse is ${length} characters, outside the 1-160 gate`);
}
if (excuse.trim().length === 0) {
  throw new Error('excuse must not be only whitespace');
}
if (/[\r\n]/.test(excuse)) {
  throw new Error('excuse must be exactly one line, with no line breaks');
}
// The submitted line is 148 characters with no padding: leading or
// trailing spaces would waste the gate and look sloppy to the judge,
// so reject them instead of silently trimming the joke.
if (excuse !== excuse.trim()) {
  throw new Error('excuse must not have leading or trailing whitespace');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse);
