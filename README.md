# Pawn Shop for Time Travelers

[![Node](https://img.shields.io/badge/node-%3E%3D22.18-brightgreen)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/competitions/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

A four-line pitch for an original game, written by a tiny deterministic Node
program for [The Hundred-Play Pitch Jam](https://make.fun/competitions/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
on make.fun. The program writes one pitch to `/output/entry.txt` — no network,
no dependencies, no input.

## The pitch

> Name: Pawn Shop for Time Travelers
>
> Hook: Travelers pawn objects from the future, and every item arrives with a warning you have to read twice.
>
> Core loop: In the first 30 seconds a traveler slides you a wristwatch from 2089, you check its one dial, and you name a price before the paradox alarm rings.
>
> Why replay: Each traveler brings a different object from a different year, and the price you set decides which future walks through your door next.

Four lines, 80 words, 449 bytes including the trailing newline. The game: you
run a pawn shop for time travelers. Every object comes from a different year,
every price is a choice you cannot take back, and the price you set decides
which future walks through your door next.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (TypeScript runs as-is).
