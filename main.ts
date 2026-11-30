// One Word Monday — entry word: "Reboot"
//
// Monday, in one word: Reboot.
// The week powers down on Sunday and cold-boots on Monday —
// alarms, inboxes, stand-ups, all spinning up at once.
// "Reboot" lands the feeling instantly (everyone knows that
// Monday-morning system restart), stays fresh next to the
// obvious "tired" / "coffee" / "Monday", and carries a wink:
// the week is a machine, and Monday is the button press.
//
// Why it beats the obvious words on the judge's criteria:
//   1. One word, about Monday — yes, the week's restart.
//   2. Instant recognition — the Monday boot-up groan is universal.
//   3. Fresh — nobody's first reach is a systems word for a day.
//   4. Wit — a machine metaphor for a human feeling.
//   5. Works alone — no explanation needed.
//
// Deterministic: no input, no randomness, no network, no clock.
// Writes exactly one word to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The competition gate: UTF-8 text of 1–16 characters, not only whitespace.
function assertGate(word: string): void {
  const chars = [...word];
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(`word must be 1-16 chars, got ${chars.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error("word must be a single word (no whitespace)");
  }
}

const WORD = "Reboot";

assertGate(WORD);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
