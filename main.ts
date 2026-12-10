// debugging-rule-01 — make.fun entry for
// "The One-Sentence Debugging Rule"
// (u-makoyo-del-the-one-sentence-debugging-rule-b76110ed).
//
// Node 22, standard library only. Writes one debugging rule to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no model call, no randomness.
//
// Revision 1: the reproduce-first draft was advice every developer
// already knows. Replaced it with the trap that actually burns hours
// unseen — debugging code that is not the code running (stale build,
// wrong environment, wrong file) — and a same-day move to expose it:
// log a changed marker and check that it appears.
// Revision 2: pinned the check to startup (so it runs before any
// breakpoint or guesswork) and tightened "the marker" to "that
// marker" so the test reads as one concrete pass/fail signal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const LINE =
  "Before debugging code, prove you're running it: at startup log the commit, config path, and a changed marker; if that marker never appears, you're fixing a stale build, wrong env, or wrong file.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
