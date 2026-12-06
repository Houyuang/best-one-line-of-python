// Entry runner: prints entry.txt (the one-line Python quine) to stdout.
// Node 22, standard library only; no network, no extra dependencies.
import { readFileSync } from "node:fs";

const ENTRY_FILE = new URL("./entry.txt", import.meta.url);

let out: string;
try {
  out = readFileSync(ENTRY_FILE, "utf8");
} catch (err) {
  console.error(`cannot read entry.txt: ${(err as Error).message}`);
  process.exit(1);
}
process.stdout.write(out);
