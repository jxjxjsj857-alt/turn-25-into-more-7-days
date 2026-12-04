/**
 * Turn $25 Into More in 7 Days: One Line — one concrete plan, written to
 * /output/entry.txt.
 *
 * The plan: spend the whole $25 up front on the tools of a window-cleaning
 * round — a $12 squeegee kit, $8 of flyers and $5 of soap — then start
 * selling first thing Monday by knocking on 30 doors at $20 a clean. Eight
 * jobs by Friday is $160, a 27% hit rate on the doors knocked. The fallback
 * is named in the line itself: if nobody bites by Tuesday, wash cars at $15
 * outside the supermarket instead, using the same kit. Every number in the
 * line checks out: $12 + $8 + $5 = $25, and 8 x $20 = $160.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Spend $25 on a $12 squeegee kit, $8 flyers and $5 soap; Monday knock on 30 doors offering $20 window cleans, land 8 jobs by Friday for $160 — if no takers by Tuesday, wash cars at $15 outside the supermarket instead.";

// The gate only accepts 1–240 characters of non-blank, single-line UTF-8
// text, so fail loudly instead of writing an entry the judge never sees.
if ([...ENTRY].length < 1 || [...ENTRY].length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-240 characters, got ${[...ENTRY].length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
