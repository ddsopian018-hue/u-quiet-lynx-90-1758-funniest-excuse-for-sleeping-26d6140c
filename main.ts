import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The sock-drawer truce: 1 a.m. me lost to 6 a.m. me. */
const line =
  "At 1 a.m. I hid my phone in the sock drawer so 6 a.m. me would have to stand up. He just closed the drawer on it.";

if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`entry must be a single line of 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
