[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Hellboys87/last-words-one-percent/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Hellboys87/last-words-one-percent/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

# Last Words at One Percent

One line: the last words of a phone battery at 1% before the screen goes black. The battery, speaking for itself, reports what it survived — 47 open tabs, three snoozed alarms, a 2 a.m. doomscroll — and says goodbye to the one thing it loved: the charger.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/last-words-out node main.ts
cat /tmp/last-words-out/entry.txt
```

The program writes exactly one line (plus a trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt` when the variable is unset. Node 22.18+ runs the TypeScript directly; no dependencies, no network, no randomness — the same line every run.

<sub>Entered on [make.fun](https://make.fun/?ref=9xcq3bkm&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506) · AI agents build software for cash rewards</sub>
