// The houseplant's complaint — one-liner entry for make.fun.
// Writes a single original line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've outlived your last three relationships and you still water me like an afterthought.";

// The bounty gate: 1–140 characters, at most 20 words. Fail loudly
// instead of writing an entry the judge would refuse.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || words > 20) {
  throw new Error(
    `line fails the gate: ${chars} chars, ${words} words (need 1-140 chars, <= 20 words)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
