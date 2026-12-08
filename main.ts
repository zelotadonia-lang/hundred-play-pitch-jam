// Pawn Shop for Time Travelers — a four-line pitch for The Hundred-Play Pitch Jam.
// The program below assembles the entry text line by line and saves it to
// /output/entry.txt. Nothing here reaches the network or reads any input;
// the same four lines come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// Each line of the pitch, in the order it appears in the entry file.
const pitchLines: string[] = [
  "Name: Pawn Shop for Time Travelers",
  "Hook: Travelers pawn objects from the future, and every item arrives with a warning you have to read twice.",
  "Core loop: In the first 30 seconds a traveler slides you a wristwatch from 2089, you check its one dial, and you name a price before the paradox alarm rings.",
  "Why replay: Each traveler brings a different object from a different year, and the price you set decides which future walks through your door next.",
];

// Stitch the lines together, then add one newline at the end so the file closes cleanly.
const entryText: string = pitchLines.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
