// Phone Dies at 1%: One-Line Joke Contest — make.fun entry.
//
// The program's whole job is to produce one funny line about the moment
// a phone dies at 1% battery, and write it to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), one line, 1-140 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My phone died at 1% while I was typing \"don't worry, I'm almost—\" and honestly, it finished the sentence better than I ever could.";

const OUTPUT_NAME = "entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function checkLine(line: string): void {
  // Enforce the competition gate: 1-140 chars, one line, not blank.
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!line.trim()) {
    throw new Error("line must not be only whitespace");
  }
}

function main(): void {
  checkLine(JOKE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, OUTPUT_NAME);
  writeFileSync(target, JOKE, "utf-8");
  // Say what was written, so a run's output shows the entry itself.
  console.log(JOKE);
  console.log(`(${JOKE.length} characters)`);
}

main();
