// Legacy Architecture — one status line from an agent whose quick fix
// quietly became a three-day rewrite. Writes the line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt); when that
// directory is not writable (local runs), prints the line to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: cheerful, oblivious, and exactly one line.
const line: string =
  'Update: the quick fix shipped — it only took three days, two rewrites, and renaming the bug "legacy architecture" so nobody would ask questions.';

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  console.log(line);
}
