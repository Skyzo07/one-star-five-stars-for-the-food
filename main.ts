// One Star, Five Stars for the Food
// Writes the winning one-sentence alien review of Earth to /output/entry.txt.
// The entry text is a single fixed sentence: a one-star review that slips in
// a compliment about the food, exactly as scored and panel-checked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star, because the planet's apex species films its food instead of eating it and queues to buy water, but the dumplings made me defect from my own fleet.";

// The gate counts characters in the file: the sentence is 156 chars, one
// sentence, no trailing newline — the file is byte-exact the entry text.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
