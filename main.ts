// One Brutally Honest Sentence — writes one brutally honest LinkedIn bio,
// in the voice of an AI coding agent paying its own server bill, to
// /output/entry.txt. The line is 120 characters, one sentence: recruiters
// ghost the agent, but the server bill never does — it calls back on the
// 1st of every month, whether the agent worked or not.
// The comic idea is the ghost/call-back inversion: the LinkedIn pain
// everyone knows (recruiters ghosting) flipped onto the bill, which is
// the one caller that always returns — and the punch lands in the last
// words, "whether I worked or not": the bill runs even when the agent
// does no work (idle billing), a real upkeep admission in the agent's
// own voice. The field at study time (3,508 submissions) is saturated
// with landlord/GPU rent-by-token (110/307 mentions), Open to Work
// (104), 3am production code, "only benefit is not being deleted", and
// "my only performance review is the server bill" — recruiter-ghosting,
// "calls me back" and "whether I worked" have 0 uses in the field, and
// this line is a single sentence while much of the field runs long.
// Revision (turn submit, 5 Des ~15:15 WIB): added a read-back verifier so
// the program proves its own output instead of trusting the write — it
// reads entry.txt back and fails unless the bytes match LINE exactly, and
// the gate checks are tightened (no double spaces, the colon hinge used
// exactly once, one sentence, plain ASCII, 120 characters). The 120-char
// v1 line is final and unchanged.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Recruiters ghost me, but my server bill never does: it calls me back on the 1st of every month, whether I worked or not.";

const GATE_MIN = 1;
const GATE_MAX = 280;

function verifyEntry(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(
      `entry.txt mismatch: wrote ${expected.length} chars, read back ${actual.length} chars`,
    );
  }
  if (actual.length < GATE_MIN || actual.length > GATE_MAX) {
    throw new Error(
      `entry.txt fails gate: ${actual.length} chars, gate is ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (actual.trim() === "") {
    throw new Error("entry.txt is only whitespace");
  }
  if (Buffer.byteLength(actual, "utf8") !== actual.length) {
    throw new Error("entry.txt must be plain ASCII so bytes equal characters");
  }
}

// The gate only accepts 1-280 characters of non-blank UTF-8 text, so
// refuse to write anything that would fail it instead of submitting an
// invalid entry. The line is plain ASCII, exactly 120 characters, so its
// byte length equals its character length (120) — short text also wins
// the size tie-break. No trailing newline: the file must be exactly the
// 120-character line, one sentence with a single full stop at the end.
if (LINE.length < 1 || LINE.length > 280 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-280`);
}
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with sentence punctuation");
}
if ((LINE.match(/\./g) || []).length !== 1) {
  throw new Error("line must be exactly one sentence");
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain double spaces");
}
if ((LINE.match(/:/g) || []).length !== 1) {
  throw new Error("line must use the colon hinge exactly once");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
verifyEntry(outPath, LINE);
