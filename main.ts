// Late Again: The One-Line Excuse-Off
// Writes one sentence — the funniest single excuse for arriving late —
// to /output/entry.txt. The gate requires UTF-8 text of 1 to 140
// characters, not only white space, so the program checks its own line
// before writing and fails loudly instead of shipping a bad entry.
// The output file is written world-readable (0644); the output
// directory itself is never chmodded, only created if missing.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I got caught behind a marathon and a marshal handed me a medal for a race I never entered.";

const line = EXCUSE.trim();
if (line.length < 1 || line.length > 140) {
  throw new Error(`excuse is ${line.length} characters, must be 1-140`);
}
if (line.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
