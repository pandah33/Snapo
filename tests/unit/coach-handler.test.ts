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

test("happy path → 200 with the answer; pending hands are passed to the coach", async () => {
  let seenPending: unknown;
  const d = deps({ pendingHands: async (u) => { seenPending = u; return [{ hand_notation: "A5s", hero_position: "UTG", stack_bb: 50 }]; } });
  const res = await handleCoachRequest("Bearer good", { question: "A5s UTG?" }, d);
  assert.equal(res.status, 200);
  assert.equal(res.body.answer, "Action: open\nIn range.");
  assert.equal(seenPending, "user-1");
});
