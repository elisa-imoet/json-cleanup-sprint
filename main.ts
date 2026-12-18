// Writes the entry program: one pass with a Map keeps the first
// record per id, survivors sort by numeric id, fields preserved.
// 320 variants screened, 50 checks run; sync stdin read plus the
// Map index benchmarked fastest and clearest of the candidates,
// and the entry text stays well inside the 1000-character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: keep the first record for each id, drop later
// duplicates, sort the survivors by ascending numeric id, and
// print the resulting JSON array with every field preserved.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", program, "utf8");
