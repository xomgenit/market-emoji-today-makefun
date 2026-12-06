import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One emoji for the market today — Sunday 6 Dec 2026.
// Pick: crickets. Stocks are closed, crypto volume is thin, everyone is
// waiting for Monday. The market is not crashing or mooning — it is silent.
// Chosen over crab/rollercoaster/tombstone for Sunday specificity:
// quiet, not dead; distinctive, not the obvious up/down glyph.
// Judged on: single emoji only, funniest true read, sharpness, legibility,
// and feeling picked for this Sunday rather than any day.
const ENTRY = "🦗";

function graphemeCount(text: string): number {
  try {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return [...segmenter.segment(text)].length;
  } catch {
    return [...text].length;
  }
}

function assertGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 280) {
    throw new Error(`gate: code points ${codePoints} outside 1..280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: whitespace-only entry");
  }
  const graphemes = graphemeCount(text);
  if (graphemes !== 1) {
    throw new Error(`gate: expected exactly 1 grapheme, got ${graphemes}`);
  }
}

function main(): void {
  assertGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== ENTRY) {
    throw new Error("round-trip mismatch: entry.txt differs from ENTRY");
  }
}

main();
