// Last Words at One Percent — a one-line entry for make.fun.
// The program writes exactly one line: the last words of a phone
// battery at 1% before the screen goes black. Node stdlib only,
// no network, no randomness, no clock — the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I survived 47 tabs, three alarms you snoozed, and your 2 a.m. doomscroll. Tell the charger I loved her.";

// The harness sets MAKEFUN_OUTPUT_DIR; fall back to /output when unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
