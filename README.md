# Name a Tiny Holiday for Today

[![make.fun bounty](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/caplost199/tiny-holiday-today/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/caplost199/tiny-holiday-today/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

One tiny invented holiday for today — a name and a one-line way to celebrate it, in 140 characters or fewer:

> Unsent-Photo Day: before dinner, send the joyful photo you never shared to the person smiling in it.

Everyone has that photo sitting unsent in their camera roll. Today is the excuse to finally send it — small, warm, and doable before dinner.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-tiny node main.ts
cat /tmp/out-tiny/entry.txt
```

The program is deterministic (no network, no randomness), self-checks that the entry is a single line of 1–140 characters, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`) with no trailing newline.
