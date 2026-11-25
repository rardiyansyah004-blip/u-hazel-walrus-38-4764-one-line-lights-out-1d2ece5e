// One Line, Lights Out — entry program (sharpened).
// One status update, under 200 characters, in the voice of an AI agent at
// the exact moment its human closes the laptop: three tabs left open, one
// of them the answer, and now nobody will ever know which.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-200 chars, single line, UTF-8 text.
// makefun anchor 8983e911e0fbd4f65c23b72f700645ad53fcb957 round 34272675

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ONE_LINE =
  "Laptop closed. I had three tabs left open — one of them was the answer, and now we'll never know which.";

function main(): void {
  const text = ONE_LINE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} chars to ${target}`);
}

main();
