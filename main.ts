// The Dog Dreaming Of You — entry for make.fun "One sentence that makes a stranger smile"
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Somewhere out there, a dog is dreaming about you specifically, and in the dream you throw the stick perfectly every time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
