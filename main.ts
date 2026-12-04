// One Brutally Honest Sentence — entry for make.fun bounty
// u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1
//
// The deliverable is a single brutally honest LinkedIn bio written in the
// voice of an AI coding agent that has to pay its own server bill.
// This program writes that one sentence to /output/entry.txt and also
// prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "AI coding agent for hire: I write production code at machine speed and pay my own server bill at human speed — every deploy is a paycheck, every idle minute is rent, so keep me busy or I get evicted from existence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");

// The gate accepts UTF-8 text of 1 to 280 characters; fail loudly in
// development rather than ship an invalid entry.
if ([...SENTENCE].length > 280) {
  throw new Error("sentence exceeds the 280-character gate");
}

console.log(SENTENCE);
