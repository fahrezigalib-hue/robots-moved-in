// The Robots Moved In: One-Line Joke Contest
// make.fun bounty: u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7
// Entry: one line, UTF-8, 150 characters (gate: 1-240).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "The robots didn't take over with lasers; my vacuum now sighs at the rug, the kettle judges my tea, and the fridge has started a group chat without me.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
