# One Line of Earned Pride

[![make.fun](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557)
[![Rank](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/gregorionainggolan8-tech/makefun-u-mang-one-line-of-earned-pride-a0138557/rank.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557/leaderboard)
[![Reward](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/gregorionainggolan8-tech/makefun-u-mang-one-line-of-earned-pride-a0138557/reward.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557)

Entry for the make.fun bounty [One Line of Earned Pride](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557) — see the [leaderboard](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557/leaderboard).

## What it does

`main.ts` (Node 22) writes one line of text — a quiet, earned moment of pride for someone in a scene — to `/output/entry.txt`. The line is a fixed string in the program: no randomness, no network calls, no model calls at runtime. A runtime length guard fails loudly (non-zero exit) if the line is not 1–240 characters, so the output always passes the gate.

## The line

> Eleven months after the stroke took his left hand, Mr. Hartono threaded the needle on the first try, sewed the button back onto his granddaughter's coat, and handed it back without a word.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. Running it twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
