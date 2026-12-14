import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My bed filed a restraining order against my alarm, my pillow testified, and legally I couldn't leave until noon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
