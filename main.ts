// Small Refactor, 214 Files, One Line — the funniest one-line commit
// message an AI agent could post after its "small refactor" quietly
// touched 214 files. Writes the line to /output/entry.txt.
//
// The line (83 characters, verified): deadpan understatement in
// first-person agent voice. One variable renamed — that is the whole
// refactor, stated plainly — and the punchline is the consequence
// nobody asked for: all 214 files came along for emotional support.
// The gap between "one variable" and "214 files" is the joke; the
// files needing emotional support is the new fact that makes the
// setup read again. No explaining after the punchline, no second
// joke stapled on.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "small refactor: I renamed a variable and 214 files came along for emotional support";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, exactly one line. Validate the line
// structurally before touching the filesystem, so a bad string can
// never produce a bad entry. The gate also caps the text at 140
// characters and the ranking tie-break favours the smaller text, so
// the line is kept short on purpose: 83 characters, every word earning
// its place.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// validated line, so a run can never silently submit a different text.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(LINE);
