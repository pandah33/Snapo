import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";
import { handleCorsPreflightRequest, createCorsResponse } from "../_shared/cors.ts";
import { safeLog, safeLogError, LogEvent } from "../_shared/logger.ts";
import { getCompleteRanges } from "../_shared/ranges-data.ts";
import { STRATEGY_CHUNKS } from "../_shared/strategy-chunks.ts";
import type { CallModel, PendingHand } from "../_shared/coach-core.ts";
import { handleCoachRequest, DAILY_QUESTIONS, PENDING_LOOKBACK_HOURS } from "../_shared/coach-handler.ts";

const ENDPOINT = "coach-answer";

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
    const res = await handleCoachRequest(req.headers.get("Authorization"), await req.json().catch(() => null), {
      getUserId: async (token) => {
        const { data: { user }, error } = await supabase.auth.getUser(token);
        if (error || !user) {
          safeLogError(LogEvent.AUTH_INVALID, error || new Error("No user"), { endpoint: ENDPOINT });
          return null;
        }
        return user.id;
      },
      // Each question is a paid model call: the limit fails closed.
      allowQuestion: async (userId) => {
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
      },
      pendingHands: async (userId) => {
        const since = new Date(Date.now() - PENDING_LOOKBACK_HOURS * 3600_000).toISOString();
        const { data, error } = await supabase
          .from("game_hands")
          .select("hand_notation, hero_position, stack_bb")
          .eq("user_id", userId)
          .eq("street", "preflop")
          .is("answered_at", null)
          .gte("created_at", since)
          .limit(100);
        if (error) {
          safeLogError(LogEvent.DB_FETCH_ERROR, error, { endpoint: ENDPOINT });
          return null;
        }
        return (data ?? []) as PendingHand[];
      },
      ranges: getCompleteRanges(),
      chunks: STRATEGY_CHUNKS,
      callModel: anthropicCaller(apiKey, Deno.env.get("COACH_MODEL") ?? "claude-haiku-5-5"),
    });
    safeLog(res.status === 200 ? LogEvent.REQUEST_SUCCESS : LogEvent.VALIDATION_FAILED, { endpoint: ENDPOINT, status: res.status });
    return createCorsResponse(res.body, res.status, origin);
  } catch (error) {
    safeLogError(LogEvent.REQUEST_ERROR, error, { endpoint: ENDPOINT });
    return createCorsResponse({ error: "The coach is unavailable right now." }, 500, origin);
  }
});
