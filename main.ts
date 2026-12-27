import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "I was not asleep; I was giving my eyelids a chance to proofread the meeting notes from the inside.";

if (excuse.length < 1 || excuse.length > 160) {
  throw new Error(`Excuse must be 1-160 characters, got ${excuse.length}.`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

console.log(`${excuse.length} characters: ${excuse}`);
