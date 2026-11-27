import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One autocorrect fail, written to /output/entry.txt.
const ENTRY =
  "Hi all, fire drill at 2pm. It's freezing out there, so please bring your goats. *COATS. Do not bring goats.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
