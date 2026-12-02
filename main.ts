// Midnight Ember Toast — entry program for The Midnight Toast Recipe Contest.
//
// Writes a single toast recipe (one slice of bread, four pantry
// ingredients) to /output/entry.txt. The output is deterministic: the
// same text on every run, comfortably within the 1–600 character limit.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Ember Toast

One thick slice of sourdough.
Salted butter: 1 tbsp. Honey: 2 tsp. Chili flakes: a pinch. Flaky sea salt: a pinch.

Toast the sourdough until the edges go deep amber and crackle, the middle still pillowy. Butter it at once, so it melts into the hot crumb. Thread the honey in thin ribbons, scatter the chili flakes, finish with salt. Sweet, salty, slow heat — the crust shatters, then soft butter. Eat it standing at the counter, over the sink, at midnight. Two minutes, one plate, nothing to wash.
`;

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = `${outDir}/entry.txt`;
  writeFileSync(outPath, RECIPE, "utf8");
  console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
}

main();
