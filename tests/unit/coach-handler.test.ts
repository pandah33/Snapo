import { test } from "node:test";
import assert from "node:assert/strict";
import { handleCoachRequest, type CoachDeps } from "../../supabase/functions/_shared/coach-handler.ts";
import type { RangeRow } from "../../supabase/functions/_shared/coach-core.ts";

const ranges: RangeRow[] = [
  { spot_type: "OPEN", hand_notation: "A5s", hero_position: "UTG", villain_position: "", stack_bb: 50, correct_action: "open" },
];

function deps(over: Partial<CoachDeps> = {}): CoachDeps & { modelCalls: number } {
  const d = {
    modelCalls: 0,
    getUserId: async (t: string) => (t === "good" ? "user-1" : null),
    allowQuestion: async () => true,
    pendingHands: async () => [],
    ranges,
    chunks: [],
    callModel: async () => {
      d.modelCalls++;
      return { content: [{ type: "text" as const, text: "Action: open\nIn range." }], stop_reason: "end_turn" };
    },
    ...over,
  };
  return d;
}

test("no or invalid token → 401, no model call", async () => {
  const d = deps();
  assert.equal((await handleCoachRequest(null, { question: "x" }, d)).status, 401);
  assert.equal((await handleCoachRequest("Bearer bad", { question: "x" }, d)).status, 401);
  assert.equal(d.modelCalls, 0);
});

test("empty or too long question → 400, no model call", async () => {
  const d = deps();
  assert.equal((await handleCoachRequest("Bearer good", { question: "  " }, d)).status, 400);
  assert.equal((await handleCoachRequest("Bearer good", { question: "x".repeat(501) }, d)).status, 400);
  assert.equal((await handleCoachRequest("Bearer good", null, d)).status, 400);
  assert.equal(d.modelCalls, 0);
});

test("rate limit refused (or failing closed) → 429, no model call", async () => {
  const d = deps({ allowQuestion: async () => false });
  const res = await handleCoachRequest("Bearer good", { question: "A5s UTG?" }, d);
  assert.equal(res.status, 429);
  assert.match(res.body.error ?? "", /Daily coach limit/);
  assert.equal(d.modelCalls, 0);
});

test("pending-hands lookup failing → 503, no model call", async () => {
  const d = deps({ pendingHands: async () => null });
  assert.equal((await handleCoachRequest("Bearer good", { question: "A5s UTG?" }, d)).status, 503);
  assert.equal(d.modelCalls, 0);
});

test("happy path → 200 with the answer", async () => {
  const res = await handleCoachRequest("Bearer good", { question: "A5s UTG?" }, deps());
  assert.equal(res.status, 200);
  assert.equal(res.body.answer, "Action: open\nIn range.");
});

test("pending hands reach the coach: a hand on screen is locked", async () => {
  const sent: string[] = [];
  let turn = 0;
  const d = deps({
    pendingHands: async () => [{ hand_notation: "A5s", hero_position: "UTG", stack_bb: 50 }],
    callModel: async (req) => {
      sent.push(JSON.stringify(req.messages));
      return turn++ === 0
        ? { content: [{ type: "tool_use" as const, id: "t1", name: "lookup_range_decision", input: { hand: "A5s", hero_position: "UTG", stack_bb: 50 } }], stop_reason: "tool_use" }
        : { content: [{ type: "text" as const, text: "Answer this hand first: then ask me again." }], stop_reason: "end_turn" };
    },
  });
  const res = await handleCoachRequest("Bearer good", { question: "A5s UTG?" }, d);
  assert.equal(res.status, 200);
  assert.match(sent[1], /locked/);
  assert.doesNotMatch(sent[1], /\\"action\\"/);
});
