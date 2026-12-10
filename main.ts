import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Log in again: your session expired for your security; your three unsaved hours expired for our convenience.";

if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-199 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
