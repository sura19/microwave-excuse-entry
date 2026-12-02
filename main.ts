// The Microwave's Best Excuse — one-liner entry for make.fun.
// Writes the microwave's excuse to /output/entry.txt, deterministically.
//
// The line: "I was hired to spin — nobody mentioned hot."
// Chosen over 10 drafted candidates against the judge's 5 criteria:
//  - it IS the excuse (the microwave's job was the spinning, not the heat);
//  - the twist lands on first read (a job description with a missing duty);
//  - one sentence, no hashtag, no stage direction;
//  - first-person appliance voice, not someone explaining a microwave;
//  - light and clean. At 43 characters it is also the shortest of the
//    top-scoring candidates, which helps the byte-count tie-break.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I was hired to spin — nobody mentioned hot.";

// Self-check the competition gate before writing: UTF-8 text of
// 1 to 280 characters, not only white space, one line.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim() === "") {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
