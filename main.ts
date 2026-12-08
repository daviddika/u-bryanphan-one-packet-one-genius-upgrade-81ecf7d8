// One Packet, One Genius Upgrade — make.fun entry.
//
// Writes one vivid sentence naming the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Fully deterministic: no network, no randomness, no clock, no
// environment dependence beyond the output directory. Every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Toast the dry noodle block in sesame oil until golden, then boil it in half the water, and the nutty, springy strands arrive in a broth twice as rich.";

// The gate: UTF-8 text of 1 to 180 characters, not only whitespace,
// a single sentence on a single line. The upgrade is a chef's trick —
// toasting the dry noodle block in sesame oil before boiling, so the
// noodles turn nutty and springy, and boiling in half the water
// concentrates the packet broth — not the obvious egg, cheese or chili oil.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-180`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
