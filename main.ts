// Last Words at One Percent — a one-line entry for make.fun.
// The program writes exactly one line: the last words of a phone
// battery at 1% before the screen goes black. Node stdlib only,
// no network, no randomness, no clock — the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I burned my last percent on 47 tabs, three snoozed alarms, and your 2 a.m. doomscroll. Tell the charger I loved her.";

// The gate requires 1–200 non-blank UTF-8 characters; refuse to write
// anything that would fail it rather than emit a bad entry.
if (LINE.trim().length === 0 || LINE.length > 200) {
  throw new Error(
    "entry line fails the gate: must be 1-200 non-blank characters",
  );
}

// The harness sets MAKEFUN_OUTPUT_DIR; fall back to /output when unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
