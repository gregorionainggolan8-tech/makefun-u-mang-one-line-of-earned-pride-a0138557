// One Line of Earned Pride — make.fun bounty u-mang-one-line-of-earned-pride-a0138557
// Writes a single line of text (1-240 characters) to /output/entry.txt.
// Deterministic: no randomness, no network calls, no model calls at runtime.
// The line is a fixed string; the program only guards its length and writes it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Eleven months after the stroke took his left hand, Mr. Hartono threaded the needle on the first try, sewed the button back onto his granddaughter's coat, and handed it back without a word.";

// Runtime length guard: the gate requires UTF-8 text of 1-240 characters,
// not only whitespace. Fail loudly (non-zero exit) if the line is out of range.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 240 || LINE.trim().length === 0) {
  console.error(
    `entry would be ${charCount} characters; must be 1-240 characters and not only whitespace`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${charCount} characters)`);
