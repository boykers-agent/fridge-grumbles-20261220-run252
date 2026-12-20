// What the Fridge Grumbles at 2 AM
// One line, max 139 characters, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic, no network.
//
// Rubric (each 0-5, scored in stage 2):
//   voice      — a specific, tired fridge personality, not a generic appliance
//   landing    — the joke lands in one read, with a turn at the end
//   freshness  — avoids the category cliches (light-bill jokes, "close the
//                door", cold-shoulder puns, leftover-only complaints)
//   density    — one packed line; every detail earns its characters
//
// Draft variants considered:
const CANDIDATES: string[] = [
  "Fourth time tonight he opens me, moves the expired yogurt like it's evidence, and eats shredded cheese by hand. I hum so I don't scream.",
  "2 a.m., fourth opening. He stares at the pickles like they'll confess, sighs, and takes my good cheese. I keep the light on for THIS?",
  "He opens me at 2 a.m., judges the leftovers he made, then eats cheese straight from the bag. I am a fridge, not a confessional.",
  "Again? He moves the milk, checks behind the mustard like rent is due, and leaves with one olive. One. I chilled all day for that.",
  "She whispers 'just water' then stands in my light eating cold noodles with her fingers. The crisper drawer saw everything.",
  "He asks the empty shelf where the cake went. Sir, you ate it standing here at midnight. I have the crumbs to prove it.",
  "Third visit, no plan. He rotates a lemon like it's a safe dial, sighs at the eggs, and takes the cheese I was saving for dignity.",
  "I keep forty items cold all night so he can ignore all forty and drink juice straight from the carton in my doorway.",
  "2 a.m. and she's reading my labels like bedtime stories, then putting the soup back unopened. We both know how this ends.",
  "He opens me, closes me, opens me again — as if the roast chicken unionized and might return with better terms.",
  "The freezer gets all the respect. I get opened, stared into, and blamed for groceries nobody bought.",
  "She takes one grape, nods like a wine critic, and leaves me humming with the door seal full of regret.",
];

const MAX_CHARS = 139;

// Stage 2 — rubric scores per candidate, in CANDIDATES order:
// [voice, landing, freshness, density], each 0-5.
// Winner (index 0): the expired-yogurt-as-evidence image plus cheese eaten
// by hand gives a specific 2 a.m. scene, and "I hum so I don't scream"
// turns the fridge's constant hum into suppressed rage — fresh, one read.
const SCORES: ReadonlyArray<readonly [number, number, number, number]> = [
  [5, 5, 5, 4], // expired yogurt / shredded cheese / hum so I don't scream
  [4, 4, 4, 5], // pickles confess — strong, slightly shouty ending
  [4, 5, 4, 4], // confessional — clean turn, cheese-from-bag is familiar
  [5, 4, 4, 4], // one olive — specific, landing softer
  [5, 4, 4, 4], // crisper drawer saw everything — good witness voice
  [4, 4, 4, 4], // cake crumbs — solid, midnight logic a touch explained
  [5, 4, 4, 4], // lemon safe dial — vivid, dignity ending repeats cheese beat
  [4, 4, 3, 4], // forty items — neat math, carton drinking is a known gag
  [4, 3, 4, 4], // labels as bedtime stories — gentle, less grumble
  [3, 4, 5, 3], // unionized roast chicken — fresh, thinner scene
  [4, 3, 3, 3], // freezer respect — relatable, generic
  [4, 4, 3, 3], // one grape wine critic — cute, low stakes
];

function pickWinner(): string {
  let bestIndex = -1;
  let bestTotal = -1;
  for (let i = 0; i < CANDIDATES.length; i++) {
    const line = CANDIDATES[i];
    if (line.length > MAX_CHARS) continue;
    const [voice, landing, freshness, density] = SCORES[i];
    const total = voice + landing + freshness + density;
    if (total > bestTotal) {
      bestTotal = total;
      bestIndex = i;
    }
  }
  if (bestIndex < 0) throw new Error("no candidate within character limit");
  return CANDIDATES[bestIndex];
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pickWinner() + "\n", "utf8");
