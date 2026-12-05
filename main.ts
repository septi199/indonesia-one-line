// Indonesia in One Line — make.fun bounty entry.
// Writes a single promotional line about Indonesia to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no dependencies, no randomness, no network;
// every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is assembled from its beats so each image can be
// read on its own: dawn landmark, dusk surf, the archipelago
// in numbers, then the invitation to book.
const BEATS: readonly string[] = [
  "From sunrise over Borobudur to sunset surf in Bali,",
  "Indonesia packs 17,000 islands of volcanoes, jungle temples,",
  "street-food feasts and warm smiles into one trip",
  "\u2014 book the flight, the islands are waiting.",
];

function buildLine(beats: readonly string[]): string {
  return beats.join(" ");
}

function validateLine(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry line must be 1-280 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const line = buildLine(BEATS);
  validateLine(line);
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
