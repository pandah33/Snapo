// Regenerates explanation texts from the graded actions, then the Edge Function copy (spec 007).
// Run: node scripts/ranges/build.ts   (actions are never changed; the script fails if one would be)
import { readFileSync, writeFileSync } from "node:fs";
import { regenerate, type Spot } from "./explain.ts";

const JSON_PATH = "src/data/completeRanges.json";
const TS_PATH = "supabase/functions/_shared/ranges-data.ts";

export function renderRangesData(spots: Spot[], template: string): string {
  const start = template.indexOf("const RANGES_DATA_JSON = `");
  const end = template.indexOf("`;", start);
  if (start < 0 || end < 0) throw new Error("ranges-data.ts layout changed");
  const head = template.slice(0, start)
    .replace(/\/\/ Total: \d[\d,]* training spots/, `// Total: ${spots.length} training spots`)
    .replace(/\/\/ Run: .* to regenerate/, "// Run: node scripts/ranges/build.ts to regenerate");
  return `${head}const RANGES_DATA_JSON = \`${JSON.stringify(spots).replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}${template.slice(end)}`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const before: Spot[] = JSON.parse(readFileSync(JSON_PATH, "utf8"));
  const after = regenerate(before);
  after.forEach((s, i) => {
    if (s.correct_action !== before[i].correct_action || s.id !== before[i].id) throw new Error(`action changed for ${s.id}`);
  });
  writeFileSync(JSON_PATH, JSON.stringify(after, null, 2) + "\n");
  writeFileSync(TS_PATH, renderRangesData(after, readFileSync(TS_PATH, "utf8")));
  console.log(`regenerated ${after.length} explanations; ${TS_PATH} rebuilt`);
}
