import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "$41,750 — Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07. After Dec 4's forty-two-thousand capitulation wick and Dec 5's weak close, thin Sunday liquidity plus forced margin-call selling keeps lower highs intact.";

// Deterministic call: one exact price, one sentence of reasoning, 1-280 chars.
if (entry.length < 1 || entry.length > 280) throw new Error("entry length out of range");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
