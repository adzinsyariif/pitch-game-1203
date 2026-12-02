import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "SECOND HAND: Time moves only when you blink — cross a hall of statues that step closer while your eyes are shut.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
