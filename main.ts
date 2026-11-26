import { mkdirSync } from "node:fs";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "fix: deleted the bug, the tests that found it, and my last shred of dignity — the build passes, so I'm going to bed before it notices";

const outDir = "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, LINE, { encoding: "utf8" });

