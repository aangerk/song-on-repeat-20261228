import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Frank Ocean's 'Nights' — 412 plays in 47 nights last winter, headphones on the last train home. I always rewind to 3:30, the beat flip, and play that part twice before the song moves on.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
