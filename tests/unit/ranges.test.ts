// Spec 007: one source of truth for preflop ranges, explanations that agree with the graded action.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { indexSpots, parseRange, regenerate, CATEGORY, VERB, groupKey, type Spot } from "../../scripts/ranges/explain.ts";
import { renderRangesData } from "../../scripts/ranges/build.ts";

const spots: Spot[] = JSON.parse(readFileSync("src/data/completeRanges.json", "utf8"));
const { groups, byHand } = indexSpots(spots);
const embedded = (() => {
  const t = readFileSync("supabase/functions/_shared/ranges-data.ts", "utf8");
  const s = t.indexOf("const RANGES_DATA_JSON = `") + "const RANGES_DATA_JSON = `".length;
  return { text: t, spots: JSON.parse(t.slice(s, t.indexOf("`;", s))) as Spot[] };
})();

/** Reads a short explanation back: "<situation>: <verb>. <Category> here: 3-bet X; call Y; fold the rest." */
function readBack(s: Spot): Map<string, Set<string>> {
  const universe = groups.get(groupKey(s))!.map((x) => x.hand_notation);
  const ranges = new Map<string, Set<string>>();
  const m = s.explanation.match(/here: (.*?)(; fold the rest)?\.$/);
  if (!m) return ranges;
  for (const part of m[1].split("; ")) {
    const [verb, ...rest] = part.split(" ");
    const action = Object.entries(VERB).find(([, v]) => v === verb)![0];
    ranges.set(action, parseRange(rest.join(" "), universe));
  }
  return ranges;
}

test("AC1: every explanation states the graded action first", () => {
  for (const s of spots) assert.match(s.explanation, new RegExp(`^[^:]+: ${VERB[s.correct_action]}\\. `), s.id);
});

test("AC1: the range in every explanation, read back, is exactly the graded range of its group", () => {
  let checked = 0;
  for (const group of groups.values()) {
    for (const s of group) {
      const stated = readBack(s);
      for (const action of ["open", "shove", "3bet", "call"]) {
        const graded = new Set(group.filter((x) => x.correct_action === action).map((x) => x.hand_notation));
        assert.deepEqual(stated.get(action) ?? new Set(), graded, `${s.explanation} [${action}]`);
      }
      checked++;
    }
  }
  assert.equal(checked, spots.length);
});

test("AC1: detailed variations match the same hand's action at the other seats", () => {
  for (const s of spots.filter((x) => x.detailed_explanation)) {
    const v = s.detailed_explanation!.variations;
    for (const m of v.matchAll(/(open|fold|call|3-bet|shove) (?:from|vs) ((?:UTG|HJ|CO|BTN|SB|BB)(?:, (?:UTG|HJ|CO|BTN|SB|BB))*)/g)) {
      const action = m[1] === "3-bet" ? "3bet" : m[1];
      for (const p of m[2].split(", ")) {
        const key = s.spot_type === "DEFEND_VS_OPEN" ? `${s.spot_type}|${s.hero_position}|${p}|${s.stack_bb}|${s.hand_notation}` : `${s.spot_type}|${p}||${s.stack_bb}|${s.hand_notation}`;
        assert.equal(byHand.get(key)?.correct_action, action, `${s.id}: ${v}`);
      }
    }
    assert.match(s.detailed_explanation!.boundary, new RegExp(`${s.hand_notation} is ${s.correct_action === "fold" ? "outside" : "inside"} that range\\.$`));
  }
});

// ---- Independent oracle: standard poker notation, written without explain.ts ----
const R = "AKQJT98765432";
const rv = (c: string) => 14 - R.indexOf(c);
const VERB_ORACLE: Record<string, string> = { open: "open", fold: "fold", call: "call", "3-bet": "3bet", shove: "shove" };

/** Expands one token: "77+", "22–55", "ATs+", "A2s–A5s", "54s–87s" (same gap), or a single hand. */
function expand(token: string): string[] {
  const sfx = token.length > 2 && /[so]/.test(token[2]) ? token[2] : "";
  if (token.endsWith("+")) {
    const h = token.slice(0, -1);
    if (h[0] === h[1]) return [...R].filter((c) => rv(c) >= rv(h[0])).map((c) => c + c);
    return [...R].filter((c) => rv(c) >= rv(h[1]) && rv(c) < rv(h[0])).map((c) => h[0] + c + sfx);
  }
  if (token.includes("–")) {
    const [lo, hi] = token.split("–");
    if (lo[0] === lo[1]) return [...R].filter((c) => rv(c) >= rv(lo[0]) && rv(c) <= rv(hi[0])).map((c) => c + c);
    if (lo[0] === hi[0]) return [...R].filter((c) => rv(c) >= rv(lo[1]) && rv(c) <= rv(hi[1])).map((c) => lo[0] + c + sfx);
    const g = rv(lo[0]) - rv(lo[1]);
    return [...R].filter((c) => rv(c) >= rv(lo[0]) && rv(c) <= rv(hi[0])).map((c) => c + R[R.indexOf(c) + g] + sfx);
  }
  return [token];
}

test("oracle: every hand named in an explanation has that action in that situation, and none is missing", () => {
  const actionAt = new Map(spots.map((s) => [`${s.spot_type}|${s.hero_position}|${s.villain_position}|${s.stack_bb}|${s.hand_notation}`, s.correct_action]));
  for (const s of spots) {
    const sit = `${s.spot_type}|${s.hero_position}|${s.villain_position}|${s.stack_bb}`;
    const head = s.spot_type === "DEFEND_VS_OPEN" ? `${s.hero_position} vs ${s.villain_position} open at ${s.stack_bb}bb: ` : `${s.hero_position} at ${s.stack_bb}bb: `;
    assert.ok(s.explanation.startsWith(head), `${s.id}: situation`);
    const m = s.explanation.match(/here: (.*?)(; fold the rest)?\.$/);
    const listed = new Set<string>();
    if (m) for (const part of m[1].split("; ")) {
      const verb = part.slice(0, part.indexOf(" "));
      const action = VERB_ORACLE[verb];
      assert.ok(action, `${s.id}: verb ${verb}`);
      for (const tok of part.slice(verb.length + 1).split(", ")) for (const h of expand(tok)) {
        assert.equal(actionAt.get(`${sit}|${h}`), action, `${s.explanation} → ${h}`);
        listed.add(h);
      }
    }
    const peers = spots.filter((x) => x.card_type === s.card_type && `${x.spot_type}|${x.hero_position}|${x.villain_position}|${x.stack_bb}` === sit);
    for (const p of peers) if (p.correct_action !== "fold") assert.ok(listed.has(p.hand_notation), `${s.explanation} misses ${p.hand_notation}`);
    if (m && peers.some((p) => p.correct_action === "fold")) assert.ok(m[2], `${s.explanation}: says "fold the rest"`);
  }
});

test("golden explanations", () => {
  const find = (h: string, st: string, hero: string, v = "", bb = 50) => spots.find((s) => s.hand_notation === h && s.spot_type === st && s.hero_position === hero && s.villain_position === v && s.stack_bb === bb)!.explanation;
  assert.equal(find("A5s", "OPEN", "UTG"), "UTG at 50bb: open. Suited aces here: open AJs+, A2s–A5s; fold the rest.");
  assert.equal(find("88", "SHOVE", "UTG", "", 15), "UTG at 15bb: shove. Pocket pairs here: shove 88+; fold the rest.");
  assert.equal(find("AJo", "OPEN", "UTG"), "UTG at 50bb: fold. Offsuit aces here: open AQo+; fold the rest.");
  assert.match(find("72o", "OPEN", "BTN"), /^BTN at 50bb: fold\. No weak offsuit hands open here\.$/);
});

test("AC5: regenerating is stable and never changes an action", () => {
  const again = regenerate(spots);
  assert.deepEqual(again, spots, "committed JSON is up to date (run node scripts/ranges/build.ts)");
});

test("AC3/AC4: the Edge Function copy equals the JSON and its header shows the real total", () => {
  assert.deepEqual(embedded.spots, spots);
  assert.match(embedded.text, new RegExp(`// Total: ${spots.length} training spots`));
  assert.equal(renderRangesData(spots, embedded.text), embedded.text);
});

test("AC2: the stale CSV is gone and no doc calls anything but the JSON the source", () => {
  assert.equal(existsSync("src/data/snapo_complete_ranges.csv"), false);
  for (const f of ["README.md", "CLAUDE.md", "src/data/completeRanges.ts"]) assert.doesNotMatch(readFileSync(f, "utf8"), /snapo_complete_ranges\.csv|Total: 2535/, f);
});

test("AC4: the ranges audit against the strategy doc reports 0 action mismatches", (t) => {
  let out: string;
  try { out = execFileSync("python3", ["scripts/audit-ranges.py"], { encoding: "utf8" }); }
  catch (e) { if ((e as NodeJS.ErrnoException).code === "ENOENT") { t.skip("python3 not installed"); return; } throw e; }
  assert.match(out, /Action mismatches: 0\b/);
});

test("every category has a readable name", () => {
  for (const s of spots) assert.ok(CATEGORY[s.card_type], s.card_type);
});
