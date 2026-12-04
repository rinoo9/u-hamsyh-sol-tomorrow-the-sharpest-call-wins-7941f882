import { mkdirSync, writeFileSync } from "node:fs";

// Live SOL price when the call was written (Dec 5 2026 ~03:10 WIB, CoinGecko):
// $61.49, -7.48% in 24h, after closes of $70.55 (Dec 2) and $68.76 (Dec 3).
// Three straight down days broke the $62 support, so the call targets the
// next support at $58; a close back above $66 (the Dec 4 open area) kills it.
const ENTRY = "SOL lands at $58 tomorrow: three straight down days have broken $62 support with sellers still in control and no bounce yet, so momentum carries it to the next support at $58. Wrong if SOL closes back above $66.";

// The gate requires 1-300 UTF-8 characters of non-blank text.
if (ENTRY.length < 1 || ENTRY.length > 300 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-300 non-blank characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
