// The Printer Finally Answers
// make.fun competition u-mang-the-printer-finally-answers-8fbf0907
// One line, 1-240 characters, that the office printer would say back.
// The punchline turns on the classic impatient-user habit: hammering Print
// over and over, then getting every copy at once, at the worst possible time.
// Fresh angle — the field is saturated with error codes, "41,209 sheets, zero
// thank-yous", "you are the jam", and search-history threats, so this entry
// uses none of those. The machine's voice is flat, literal, faintly
// passive-aggressive: it counted the clicks, and it is keeping the receipt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You clicked Print fourteen times. Noted. All fourteen copies arrive at 4:59 on Friday.";

// Gate: 1-240 characters, single line, not only whitespace.
if (line.length < 1 || line.length > 240) {
  throw new Error(`entry is ${line.length} characters, must be 1-240`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} characters to /output/entry.txt`);
