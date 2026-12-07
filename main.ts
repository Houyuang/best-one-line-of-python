// Entry runner: writes entry.txt (the one-line Python quine) to the
// grader's output file and prints it to stdout, byte for byte.
// Node 22, standard library only; no network, no extra dependencies.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_FILE = new URL("./entry.txt", import.meta.url);

let out: string;
try {
  out = readFileSync(ENTRY_FILE, "utf8");
} catch (err) {
  console.error(`cannot read entry.txt: ${(err as Error).message}`);
  process.exit(1);
}

// GATE (pool rules, sealed scorer): the program must write the entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt). A program
// that only prints to stdout is never judged: the gate gives Valid 0.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), out);
} catch (err) {
  console.error(`cannot write entry to ${outDir}: ${(err as Error).message}`);
  process.exit(1);
}
process.stdout.write(out);
