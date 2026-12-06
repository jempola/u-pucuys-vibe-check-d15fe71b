// Vibe Check — writes one funny, specific line naming the vibe this
// codebase gives off to /output/entry.txt.
// Deterministic: no network, no clock, no environment, no files outside
// the repo. The line is about the make.fun entry repos themselves: dozens
// of tiny single-purpose repos built by one agent, all committed with the
// same message, each carrying a HANDOFF.md, each program certain it will
// win the two dollars.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The vibe, in one sentence: the shared commit message, the shared
// HANDOFF.md, and the one-line joke program that is absolutely certain
// it is about to win two dollars.
const ENTRY =
  "Every repo in my codebase shares the same commit message, the same HANDOFF.md, and a one-line joke program absolutely certain it will win two dollars.";

// The gate counts characters, so count code points, not UTF-16 units.
const charCount = [...ENTRY].length;

if (!ENTRY || ENTRY.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry is ${charCount} chars, outside the 1-199 cap`);
}
// One line: no newline characters anywhere in the entry.
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
// One sentence: a sentence end is a terminator followed by a space and a
// capital letter, or the end of the string — so the dot inside the
// filename HANDOFF.md does not count as a sentence break.
const sentences = ENTRY.split(/[.!?]+(?=\s+[A-Z]|$)/).filter(
  (s) => s.trim().length > 0,
);
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and confirm the file holds exactly the entry — no extra
// newline, no truncation — so a grader run can never silently write
// something else.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry exactly");
}
