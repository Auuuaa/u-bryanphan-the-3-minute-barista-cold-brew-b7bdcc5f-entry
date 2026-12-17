import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// A repeatable 1:8 concentrate, diluted 1:2 to serve, in exactly 180 characters.
const recipe =
  "100g coarse coffee + 800g cold water; stir 10s, steep 12h, strain gently. Mix 1:2 concentrate:cold water/milk over ice. Secret: pre-wet grounds, never squeeze filter—no bitterness.";

if (recipe.length > 180) {
  throw new Error(`Recipe is ${recipe.length} characters; maximum is 180.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const candidates = outputDir
  ? [join(outputDir, "entry.txt")]
  : [
      "/output/entry.txt",
      join(dirname(fileURLToPath(import.meta.url)), "entry.txt"),
    ];

let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, recipe + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next permitted output location.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to any permitted location.");
}

console.log(recipe);
