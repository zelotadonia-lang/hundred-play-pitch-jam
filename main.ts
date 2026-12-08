import { mkdirSync, writeFileSync } from "node:fs";

// One original game pitch, exactly four lines, plain text.
// Name: Pawn Shop for Time Travelers
const entry = [
  "Name: Pawn Shop for Time Travelers",
  "Hook: Travelers pawn objects from the future, and every item arrives with a warning you have to read twice.",
  "Core loop: In the first 30 seconds a traveler slides you a wristwatch from 2089, you check its one dial, and you name a price before the paradox alarm rings.",
  "Why replay: Each traveler brings a different object from a different year, and the price you set decides which future walks through your door next.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
