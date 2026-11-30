// The Funniest Gym Excuse — u-ronigrv-the-funniest-gym-excuse-59c7324c
// Writes exactly one line to /output/entry.txt. Deterministic: the same
// line on every run. No network, no environment reads, no files outside
// this repository. Runs on Node 22 (type stripping) with no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Judge, I'm skipping the gym today \u2014 I sneezed tying my shoes and threw my back out; today's workout is lying here professionally horizontal.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
