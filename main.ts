// One Line, Real Laughs: Life With AI Assistants
// Writes a single original one-liner (<= 140 characters) to entry.txt
// in the harness output directory. Node standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked my AI to make me sound professional, and it turned 'per my last email' into a threat so polite HR framed it.";

const MAX_CHARS = 140;

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  // The gate counts characters of UTF-8 text; make sure the line
  // round-trips through UTF-8 unchanged (no lone surrogates).
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Read back and confirm the bytes on disk are exactly the joke,
  // so a partial write can never slip a truncated punchline through.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt read-back does not match the intended line");
  }
  console.log(`wrote ${[...LINE].length} characters to ${outPath}`);
}

main();
