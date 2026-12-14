// Name a Tiny Holiday for Today — make.fun entry
// Deterministic: no network, no randomness. Writes one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Unsent-Photo Day: before dinner, send the joyful photo you never shared to the person smiling in it.";

// Self-check: exactly one line, 1-140 characters.
if (LINE.length < 1 || LINE.length > 140 || /[\r\n]/.test(LINE)) {
  console.error(`Invalid entry: ${LINE.length} chars, must be one line of 1-140.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
