import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";
import { handleCorsPreflightRequest, createCorsResponse } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";
import { getCompleteRanges } from "../_shared/ranges-data.ts";
import { STRATEGY_CHUNKS } from "../_shared/strategy-chunks.ts";
import { runCoach, MAX_QUESTION_CHARS, type CallModel, type PendingHand } from "../_shared/coach-core.ts";

// 20 questions per user per day. Each question is a paid model call, so the limit fails closed.
const DAILY_QUESTIONS = 20;
const ENDPOINT = "coach-answer";

async function allowedByRateLimit(supabase: SupabaseClient, userId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("check_rate_limit", {
    p_identifier: userId,
    p_endpoint: ENDPOINT,
    p_max_requests: DAILY_QUESTIONS,
    p_window_minutes: 1440,
  });
  if (error) {
    safeLogError(LogEvent.RATE_LIMIT_CHECK_ERROR, error, { endpoint: ENDPOINT });
    return false;
  }
  return data?.[0]?.allowed === true;
}

function anthropicCaller(apiKey: string, model: string): CallModel {
  return async (req) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model, ...req }),
    });
    if (!res.ok) throw new Error(`model HTTP ${res.status}`);
    const body = await res.json();
    return { content: body.content ?? [], stop_reason: body.stop_reason ?? "end_turn" };
  };
}

serve(async (req) => {
  const origin = req.headers.get("Origin");
  if (req.method === "OPTIONS") return handleCorsPreflightRequest(req);
  if (req.method !== "POST") return createCorsResponse({ error: "Method not allowed" }, 405, origin);

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return createCorsResponse({ error: "Coach is not configured" }, 503, origin);

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  try {
    const token = req.headers.get("Authorization")?.replace("Bearer ", "");
    if (!token) return createCorsResponse({ error: "Unauthorized" }, 401, origin);
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      safeLogError(LogEvent.AUTH_INVALID, authError || new Error("No user"), { endpoint: ENDPOINT });
      return createCorsResponse({ error: "Unauthorized" }, 401, origin);
    }

    const body = await req.json().catch(() => ({}));
    const question = typeof body.question === "string" ? body.question.trim() : "";
    if (!question || question.length > MAX_QUESTION_CHARS) {
      safeLog(LogEvent.INVALID_INPUT, { endpoint: ENDPOINT, reason: "question" });
      return createCorsResponse({ error: `Question must be 1-${MAX_QUESTION_CHARS} characters` }, 400, origin);
    }

    if (!(await allowedByRateLimit(supabase, user.id))) {
      safeLog(LogEvent.RATE_LIMIT_EXCEEDED, { endpoint: ENDPOINT });
      return createCorsResponse({ error: `Daily coach limit reached (${DAILY_QUESTIONS} questions).` }, 429, origin);
    }

    // Hands dealt but not answered yet: the coach must not reveal them.
    const { data: pendingRows, error: pendingError } = await supabase
      .from("game_hands")
      .select("hand_notation, hero_position, stack_bb")
      .eq("user_id", user.id)
      .is("answered_at", null)
      .eq("street", "preflop");
    if (pendingError) {
      safeLogError(LogEvent.DB_FETCH_ERROR, pendingError, { endpoint: ENDPOINT });
      return createCorsResponse({ error: "Please try again." }, 503, origin);
    }

    safeLog(LogEvent.REQUEST_START, { endpoint: ENDPOINT });
    const result = await runCoach({
      question,
      ranges: getCompleteRanges(),
      chunks: STRATEGY_CHUNKS,
      pending: (pendingRows ?? []) as PendingHand[],
      callModel: anthropicCaller(apiKey, Deno.env.get("COACH_MODEL") ?? "claude-haiku-5-5"),
    });
    safeLog(LogEvent.REQUEST_SUCCESS, { endpoint: ENDPOINT, lookups: result.lookups.length });
    return createCorsResponse({ answer: result.answer, sources: result.sources }, 200, origin);
  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: ENDPOINT });
    return createCorsResponse({ error: "The coach is unavailable right now." }, 500, origin);
  }
});
