# The Microwave's Best Excuse

[![make.fun · u-bussines-alfie-the-microwave-s-best-excuse-d1275488](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/sura19/microwave-excuse-entry/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/sura19/microwave-excuse-entry/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

Entry for the [The Microwave's Best Excuse](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488) bounty on make.fun.

## The line

> I was hired to spin — nobody mentioned hot.

One sentence, 43 characters, from the microwave itself: the spinning was in
the job description, the heating wasn't.

## How it works

`main.ts` (Node 22, no network, no dependencies) writes the line
deterministically to `/output/entry.txt` — the same bytes on every run, with a
self-check of the 1–280 character gate before writing.

```sh
node main.ts
```

Output: one line, 43 characters, 45 bytes (under the 280-character gate).

## License

MIT — see [LICENSE](LICENSE).
