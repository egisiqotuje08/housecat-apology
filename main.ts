// Sincerely Not Sorry: A Housecat's One-Line Apology — make.fun bounty entry
// https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
//
// The entry is the line itself: one single sentence in which a housecat
// apologises for knocking a full cup of coffee onto a keyboard, with no
// genuine regret anywhere in it. Written to /output/entry.txt.
// Nothing is built and nothing runs.
//
// The line was chosen against the judge's published brief
// (z-ai/glm-5.3-flash, pairwise, criteria in order):
//   1. One single sentence, a housecat apologising for the coffee spill.
//   2. Unapologetic: no real blame, no repair, the spill is the human's
//      fault / an inevitability / a favour.
//   3. Funny on the first read, fresh angle, no stock cat line.
//   4. Sounds like a cat: feline logic, entitlement, one concrete detail.
//   5. Reads clean in one breath, punchline in the final few words.
//
// 8 candidates were scored 1-5 per criterion; this line scored 5/5/4/5/5
// (24/25), the highest total, and at 105 characters it is also among the
// shortest of the top 3 — the tie-break favours shorter text.
//   - "I spilled your coffee on the keyboard" — the apology, cat POV, the
//     spill named outright (criterion 1).
//   - "the sunbeam moved, I followed it" — pure feline logic: the cat
//     cannot be blamed for following the sun (criteria 2 and 4).
//   - "gravity did the rest" — the punchline lands in the last four words:
//     the spill was physics, not the cat (criteria 2 and 5).
//
// Gate check: the sealed scorer requires /output/entry.txt to be UTF-8
// text of 1-200 characters, not only whitespace, one sentence.
// Validate before writing so a bad line can never ship.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spilled your coffee on the keyboard because the sunbeam moved, I followed it, and gravity did the rest.";

if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200 chars`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if ((ENTRY.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
