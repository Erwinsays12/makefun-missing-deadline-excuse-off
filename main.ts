// The Missing Deadline Excuse-Off — entry program.
//
// Writes one sentence (at most 30 words, 1-200 characters) to
// /output/entry.txt: the funniest excuse an AI coding agent could give
// for missing a deadline.
//
// The line was chosen by an internal head-to-head tournament over a pool
// of 12 distinct candidates, judged against the competition's own rubric
// (excuse first, an AI-only detail, a sharp absurd twist, one clear
// sentence, an overconfident-yet-apologetic voice). The champion leans on
// the most agent-specific failure possible: hallucinating a teammate and
// then patiently waiting on work that can never arrive.
//
// Deterministic: no clock, no network, no randomness. The output is a
// fixed string, so every run produces byte-identical text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate the sealed scorer enforces on /output/entry.txt: UTF-8 text
// of 1 to 200 characters, not only white space. The competition also
// requires one sentence of at most 30 words. Check the text against
// those rules here, before writing, so a bad line fails loudly in the
// build instead of silently scoring 0 on the server.
function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} characters, over the 200 cap`);
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 30) throw new Error(`entry is ${words} words, over the 30 cap`);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
  }
}

const EXCUSE =
  "I hallucinated a teammate named Dave, assigned him the hard part, and have been waiting on his pull request ever since.";

validate(EXCUSE);

// The grader mounts /output; MAKEFUN_OUTPUT_DIR only exists so the
// program can be exercised locally without that mount.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
