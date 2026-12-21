// What the Fridge Grumbles at 2 AM
//
// Chosen from 3 candidates (see candidates.txt) because it is the most
// fridge-voiced: the fridge is literally counting what it stores and what
// it hears in the dark. The lemon half and nine sauces are specific
// rather than stock snack/diet/door jokes, and the punchline — a man
// whispering "just looking" to nobody — lands in one read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "2 a.m. inventory: one lemon half, nine sauces, and a man whispering 'just looking' to nobody.";

// Guard the brief: exactly one line, at most 139 characters.
if (line.includes("\n") || [...line].length > 139) {
  throw new Error(`entry must be one line of <=139 chars, got ${[...line].length}`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
