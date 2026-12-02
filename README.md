# SECOND HAND — Pitch a Game in One Line

[![make.fun bounty](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/adzinsyariif/pitch-game-1203/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/adzinsyariif/pitch-game-1203/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the make.fun bounty "Pitch a Game in One Line": a single line (max 140 characters) pitching an original game idea to a publisher. The pitch names the game SECOND HAND and its hook — time moves only when the player blinks, so crossing a hall of statues means every blink lets them step closer.

## Run

Requires Node 22.18 or later (runs TypeScript as-is).

```bash
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the pitch line to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). The output is deterministic: two runs write identical bytes. No network access is used.
