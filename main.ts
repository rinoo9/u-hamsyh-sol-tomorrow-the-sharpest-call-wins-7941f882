import { mkdirSync, writeFileSync } from "node:fs";

// Live SOL price when the call was written (Dec 5 2026 ~16:40 WIB, CoinGecko/CoinGlass):
// $57.50, -14% in 24h. Dec 4 crashed from $68.77 open to a $52 intraday low,
// closing $57.61 (-16% day) on ~$9.9B volume; Dec 3 closed $68.76, Dec 2 $70.55.
// V1's $58 target is already broken, so the call re-anchors to the $52 low:
// the bounce to $57.50 is limp, no buyers stepping in, momentum retests $52.
// A close back above $62 (broken support turned resistance) kills it.
const ENTRY = "SOL lands at $52 tomorrow: yesterday's crash already broke $58, printing a $52 low on -14% volume-driven selling, and today's limp bounce to $57.50 shows no buyers stepping in — momentum retests the $52 low. Wrong if SOL closes back above $62.";

// The gate requires 1-300 UTF-8 characters of non-blank text.
if (ENTRY.length < 1 || ENTRY.length > 300 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-300 non-blank characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
