// The Funniest One-Line Excuse for Falling Asleep in a Meeting (Node 22, standard library only).
// Writes entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Sorry, I wasn't asleep — I was running a five-minute resilience test on this meeting, and I'm pleased to report it passed entirely without me.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1 to 160 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/160 characters`);
console.log(line);
