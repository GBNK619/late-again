// Fashionably Late: one funny line about being late again.
// Writes the director-chosen line to the make.fun output entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE =
  "I am not late, I am just running on a timezone where the meeting starts when I arrive.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

// The sealed gate wants 1 to 159 UTF-8 characters, one line, not blank.
const trimmed = SENTENCE.trim();
if (trimmed.length < 1 || trimmed.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${trimmed.length}`);
}
if (trimmed.includes("\n")) {
  throw new Error("entry must stay on a single line");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE + "\n", "utf8");
console.log(`wrote ${outPath} (${SENTENCE.length} characters)`);
console.log(SENTENCE);
