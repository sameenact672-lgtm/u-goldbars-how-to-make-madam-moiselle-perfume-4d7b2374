import { mkdirSync, writeFileSync } from "node:fs";

const perfumeRecipe =
  "For Madam Moiselle, mix 30 ml perfumer's alcohol with 6 drops bergamot, 4 orange, 5 rose, 4 jasmine, 3 patchouli, 2 vetiver, 2 vanilla, and 2 white musk; rest 14 days, then bottle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", perfumeRecipe + "\n");
console.log(perfumeRecipe);
