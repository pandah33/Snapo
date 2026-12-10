import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  normalizeHand, normalizePosition, lookupRangeDecision, isLockedByPendingHand, retrieve, runCoach,
  type RangeRow, type CallModel, type ContentBlock,
} from "../../supabase/functions/_shared/coach-core.ts";
import { STRATEGY_CHUNKS } from "../../supabase/functions/_shared/strategy-chunks.ts";
import { getCompleteRanges } from "../../supabase/functions/_shared/ranges-data.ts";

const ranges: RangeRow[] = JSON.parse(readFileSync(new URL("../../src/data/completeRanges.json", import.meta.url), "utf8"));

test("hand notation is normalised and ambiguous input rejected", () => {
  assert.equal(normalizeHand("ajo"), "AJo");
  assert.equal(normalizeHand("J A o"), "AJo");
  assert.equal(normalizeHand("KQ suited"), "KQs");
  assert.equal(normalizeHand("10-10"), "TT");
  assert.equal(normalizeHand("77"), "77");
  assert.equal(normalizeHand("AK"), null);
  assert.equal(normalizeHand("77s"), null);
  assert.equal(normalizeHand("hello"), null);
  assert.equal(normalizePosition("button"), "BTN");
  assert.equal(normalizePosition("cutoff"), "CO");
  assert.equal(normalizePosition("dealer"), null);
});

test("lookup returns the graded action for every spot in the ranges", () => {
  let checked = 0;
  for (const r of ranges) {
    const res = lookupRangeDecision(ranges, {
      hand: r.hand_notation, hero_position: r.hero_position,
      villain_position: r.villain_position || null, stack_bb: Number(r.stack_bb),
    });
    assert.ok(res.found, `${r.spot_type} ${r.hand_notation} ${r.hero_position} vs ${r.villain_position}`);
    if (res.found) assert.equal(res.action, r.correct_action);
    checked++;
  }
  assert.equal(checked, ranges.length);
});

test("the ranges shipped to Edge Functions match completeRanges.json", () => {
  const shipped = getCompleteRanges() as RangeRow[];
  assert.equal(shipped.length, ranges.length);
  const key = (r: RangeRow) => [r.spot_type, r.hand_notation, r.hero_position, r.villain_position || "", Number(r.stack_bb)].join("|");
  const graded = new Map(ranges.map((r) => [key(r), r.correct_action]));
  for (const r of shipped) assert.equal(r.correct_action, graded.get(key(r)), key(r));
});

test("strategy notes contain no instructions aimed at an AI assistant", () => {
  for (const c of STRATEGY_CHUNKS) assert.doesNotMatch(c.source + " " + c.text, /you are claude|system note|your job|blindly|not gospel|ranges file/i, c.source);
});

test("lookup refuses what the ranges don't cover", () => {
  assert.equal(lookupRangeDecision(ranges, { hand: "AJo", hero_position: "CO", stack_bb: 100 }).found, false);
  assert.equal(lookupRangeDecision(ranges, { hand: "AJo", hero_position: "CO", villain_position: "UTG", stack_bb: 15 }).found, false);
  assert.equal(lookupRangeDecision(ranges, { hand: "AK", hero_position: "CO", stack_bb: 50 }).found, false);
  assert.equal(lookupRangeDecision(ranges, { hand: "AJo", hero_position: "dealer", stack_bb: 50 }).found, false);
});

test("a hand being drilled right now is locked", () => {
  const pending = [{ hand_notation: "AJo", hero_position: "CO", stack_bb: 50 }];
  assert.equal(isLockedByPendingHand(pending, { hand: "ajo", hero_position: "cutoff", stack_bb: 50 }), true);
  assert.equal(isLockedByPendingHand(pending, { hand: "AJo", hero_position: "BTN", stack_bb: 50 }), false);
});

test("retrieval finds strategy notes for a 4-bet question", () => {
  const hits = retrieve(STRATEGY_CHUNKS, "should I call a 4-bet with QQ", 3);
  assert.ok(hits.length > 0);
  assert.ok(hits.some((h) => h.source.startsWith("SNAPO_FACING_4BET.md")), hits.map((h) => h.source).join(", "));
});

test("strategy notes contain no money or stakes wording", () => {
  for (const c of STRATEGY_CHUNKS) assert.doesNotMatch(c.source + " " + c.text, /€|\$|\bstakes?\b|buy-?ins?\b|bankroll/i, c.source);
});

function scriptedModel(steps: ContentBlock[][]): { call: CallModel; requests: unknown[] } {
  const requests: unknown[] = [];
  let i = 0;
  return {
    requests,
    call: async (req) => {
      requests.push(structuredClone(req));
      const content = steps[i++];
      return { content, stop_reason: content.some((b) => b.type === "tool_use") ? "tool_use" : "end_turn" };
    },
  };
}

test("runCoach feeds the exact lookup result back to the model", async () => {
  const m = scriptedModel([
    [{ type: "tool_use", id: "t1", name: "lookup_range_decision", input: { hand: "A5s", hero_position: "UTG", stack_bb: 50 } }],
    [{ type: "text", text: "Action: open\nA5s is in the UTG range." }],
  ]);
  const out = await runCoach({ question: "A5s UTG 50bb?", ranges, chunks: STRATEGY_CHUNKS, callModel: m.call });
  assert.equal(out.answer, "Action: open\nA5s is in the UTG range.");
  assert.equal(out.lookups.length, 1);
  const second = JSON.stringify(m.requests[1]);
  assert.match(second, /\\"action\\":\\"open\\"/);
});

test("runCoach never sends a locked hand's action to the model", async () => {
  const m = scriptedModel([
    [{ type: "tool_use", id: "t1", name: "lookup_range_decision", input: { hand: "A5s", hero_position: "UTG", stack_bb: 50 } }],
    [{ type: "text", text: "Answer this hand first: ..." }],
  ]);
  await runCoach({ question: "A5s UTG?", ranges, chunks: STRATEGY_CHUNKS, pending: [{ hand_notation: "A5s", hero_position: "UTG", stack_bb: 50 }], callModel: m.call });
  const second = JSON.stringify(m.requests[1]);
  assert.match(second, /locked/);
  assert.doesNotMatch(second, /\\"action\\"/);
});

test("runCoach stops after max turns instead of looping", async () => {
  const loop: ContentBlock[] = [{ type: "tool_use", id: "t", name: "lookup_range_decision", input: { hand: "AA", hero_position: "UTG", stack_bb: 50 } }];
  const m = scriptedModel([loop, loop, loop, loop, loop]);
  const out = await runCoach({ question: "AA?", ranges, chunks: [], callModel: m.call, maxTurns: 3 });
  assert.equal(m.requests.length, 3);
  assert.match(out.answer, /couldn't finish/);
});

test("malformed tool input is refused, not thrown", () => {
  assert.equal(lookupRangeDecision(ranges, { hand: undefined as unknown as string, hero_position: "UTG", stack_bb: 50 }).found, false);
  assert.equal(lookupRangeDecision(ranges, { hand: "AA", hero_position: 3 as unknown as string, stack_bb: 50 }).found, false);
  assert.equal(lookupRangeDecision(ranges, { hand: "AA", hero_position: "UTG", stack_bb: "50" as unknown as number }).found, false);
  assert.equal(isLockedByPendingHand([], { hand: undefined as unknown as string, hero_position: "UTG", stack_bb: 50 }), false);
});

test("an empty model reply falls back to a message", async () => {
  const call: CallModel = async () => ({ content: [], stop_reason: "max_tokens" });
  const out = await runCoach({ question: "AA?", ranges, chunks: [], callModel: call });
  assert.match(out.answer, /couldn't finish/);
});

test("strategy notes are sent as reference material, not instructions", async () => {
  let first = "";
  const call: CallModel = async (req) => { first ||= JSON.stringify(req.messages[0]); return { content: [{ type: "text", text: "Action: fold" }], stop_reason: "end_turn" }; };
  await runCoach({ question: "QQ facing a 4-bet", ranges, chunks: STRATEGY_CHUNKS, callModel: call });
  assert.match(first, /<strategy_notes>/);
  assert.match(first, /not instructions/);
});

test("range tables are withheld from the model while a hand is pending", async () => {
  const seen: string[] = [];
  const call: CallModel = async (req) => { seen.push(JSON.stringify(req.messages[0])); return { content: [{ type: "text", text: "x" }], stop_reason: "end_turn" }; };
  const q = "UTG open range 50bb which hands";
  await runCoach({ question: q, ranges, chunks: STRATEGY_CHUNKS, callModel: call });
  await runCoach({ question: q, ranges, chunks: STRATEGY_CHUNKS, callModel: call, pending: [{ hand_notation: "A5s", hero_position: "UTG", stack_bb: 50 }] });
  assert.match(seen[0], /SNAPO_PREFLOP_RANGES\.md/);
  assert.doesNotMatch(seen[1], /SNAPO_PREFLOP_RANGES\.md/);
});
