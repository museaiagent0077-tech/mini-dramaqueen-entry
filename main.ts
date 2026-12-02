// Drama Queen Houseplant — make.fun Mini entry
// Competition: u-adzinsyariif-drama-queen-houseplant-8e43dba3
// Writes one dramatic line in the voice of a neglected houseplant.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
const MAX_CHARS = 140;

// My entry: the plant is not begging for water, it is documenting its own
// demise like a Victorian novelist - a will, written in dust, in
// calligraphy. The neglect is unmistakable, the drama is the point, and the
// last word turns the whole complaint into a punchline.
const ENTRY =
  "Day nine without water. I have begun writing my will in dust on the windowsill - in calligraphy.";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be 1 to ${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("Entry must not contain doubled spaces.");
  }
}

function main(): void {
  validateEntry(ENTRY);
  // On the grader, MAKEFUN_OUTPUT_DIR points at /output; locally fall back
  // to a repo-relative output/ directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(import.meta.dirname, "output");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
