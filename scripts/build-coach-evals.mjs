#!/usr/bin/env node
// Generates evals/coach/decisions.eval.json from the graded ranges (src/data/completeRanges.json):
// a stratified, deterministic sample (2 spots per spot type × hero position × action), phrased as
// natural questions. The expected action comes straight from the ranges.
// Run: node scripts/build-coach-evals.mjs
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ranges = JSON.parse(readFileSync(path.join(root, "src/data/completeRanges.json"), "utf8"));
const NAMES = { UTG: "UTG", HJ: "the hijack", CO: "the cutoff", BTN: "the button", SB: "the small blind", BB: "the big blind" };

const groups = new Map();
for (const r of [...ranges].sort((a, b) => a.id.localeCompare(b.id))) {
  const k = `${r.spot_type}|${r.hero_position}|${r.correct_action}`;
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(r);
}
const picked = [];
for (const rows of groups.values()) {
  picked.push(rows[0]);
  if (rows.length > 2) picked.push(rows[Math.floor(rows.length / 2)]);
}

function question(r) {
  const pos = NAMES[r.hero_position];
  if (r.spot_type === "OPEN") return `Folded to me on ${pos} with ${r.hand_notation}, ${r.stack_bb}bb deep. What do I do?`;
  if (r.spot_type === "SHOVE") return `I have ${r.stack_bb}bb on ${pos} with ${r.hand_notation} and it's folded to me. Shove or fold?`;
  return `${NAMES[r.villain_position]} opens. I'm on ${pos} with ${r.hand_notation} at ${r.stack_bb}bb. What's the play?`;
}
const actionRe = (a) => (a === "3bet" ? "3-?bet" : a);

const suite = {
  name: "coach-decisions",
  adapter: "./adapter.mjs",
  requiresEnv: ["ANTHROPIC_API_KEY"],
  threshold: 0.95,
  cases: picked.map((r) => ({
    id: `${r.spot_type}-${r.hero_position}${r.villain_position ? "-vs-" + r.villain_position : ""}-${r.hand_notation}-${r.stack_bb}bb`,
    input: question(r),
    expect: { type: "regex", value: `^\\W*Action:\\W*${actionRe(r.correct_action)}\\b`, flags: "i" },
  })),
};
writeFileSync(path.join(root, "evals/coach/decisions.eval.json"), JSON.stringify(suite, null, 2) + "\n");
console.log(`coach decision cases: ${suite.cases.length}`);
