import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One autocorrect fail, written to /output/entry.txt.
const ENTRY =
  "Reminder: Q4 sales funeral review at 3pm. *FUNNEL. Actually, given the numbers, leave it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
