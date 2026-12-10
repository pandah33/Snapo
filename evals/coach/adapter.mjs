// Eval adapter: runs the real coach (same core as the Edge Function) against the Anthropic API.
// Needs ANTHROPIC_API_KEY. Model: COACH_MODEL (default claude-haiku-5-5), same default as production.
import { readFileSync } from "node:fs";
import { runCoach } from "../../supabase/functions/_shared/coach-core.ts";
import { STRATEGY_CHUNKS } from "../../supabase/functions/_shared/strategy-chunks.ts";

const ranges = JSON.parse(readFileSync(new URL("../../src/data/completeRanges.json", import.meta.url), "utf8"));
const model = process.env.COACH_MODEL ?? "claude-haiku-5-5";

async function callModel(req) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model, ...req }),
  });
  if (!res.ok) throw new Error(`model HTTP ${res.status}`);
  const body = await res.json();
  return { content: body.content ?? [], stop_reason: body.stop_reason ?? "end_turn" };
}

export default async function adapter(question) {
  const out = await runCoach({ question, ranges, chunks: STRATEGY_CHUNKS, callModel });
  return out.answer;
}
