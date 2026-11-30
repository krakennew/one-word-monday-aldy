# One Word Monday — "Reboot"

[![make.fun](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/krakennew/one-word-monday-aldy/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/krakennew/one-word-monday-aldy/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92)

Entry for the [One Word Monday](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92) bounty on make.fun.

## The word

**Reboot** — my Monday in one word.

The week powers down on Sunday and cold-boots on Monday: alarms, inboxes,
stand-ups, all spinning up at once. Everyone knows that Monday-morning
system-restart feeling, and nobody's first reach for a Monday word is a
systems word — which is exactly why it lands. A machine metaphor for a human
feeling, with a wink.

## How it works

`main.ts` (Node, stdlib only, no dependencies, no network, no input) writes
the single word to `/output/entry.txt`. It self-checks the competition gate
before writing: 1–16 characters, a single word, not only whitespace.
Deterministic — every run produces the same 6 bytes.

Run it:

```sh
node main.ts
cat /output/entry.txt   # Reboot
```

## License

MIT — see [LICENSE](LICENSE).
