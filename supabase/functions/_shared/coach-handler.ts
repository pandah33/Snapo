// Request handling for the coach-answer Edge Function, with its dependencies injected so the deny
// paths (auth, validation, rate limit, pending hands) can be unit-tested without Deno or Supabase.
import { runCoach, MAX_QUESTION_CHARS, type CallModel, type Chunk, type PendingHand, type RangeRow } from "./coach-core.ts";

export const DAILY_QUESTIONS = 20;
/** Most recent unanswered hands checked for the lock (newest first). No time bound: an old
 * unanswered hand stays locked, so waiting a day can't be used to get answers before submitting. */
export const PENDING_LIMIT = 200;

export interface CoachDeps {
  getUserId: (token: string) => Promise<string | null>;
  /** Returns true when the user may ask one more question. Must fail closed (false) on errors. */
  allowQuestion: (userId: string) => Promise<boolean>;
  /** The PENDING_LIMIT most recent preflop hands not answered yet; null on error. */
  pendingHands: (userId: string) => Promise<PendingHand[] | null>;
  ranges: RangeRow[];
  chunks: Chunk[];
  callModel: CallModel;
}

export interface CoachResponse {
  status: number;
  body: { answer?: string; sources?: string[]; error?: string };
}

export async function handleCoachRequest(authHeader: string | null, rawBody: unknown, deps: CoachDeps): Promise<CoachResponse> {
  const token = authHeader?.replace(/^Bearer\s+/i, "").trim();
  if (!token) return { status: 401, body: { error: "Unauthorized" } };
  const userId = await deps.getUserId(token);
  if (!userId) return { status: 401, body: { error: "Unauthorized" } };

  const q = (rawBody as { question?: unknown } | null)?.question;
  const question = typeof q === "string" ? q.trim() : "";
  if (!question || question.length > MAX_QUESTION_CHARS) {
    return { status: 400, body: { error: `Question must be 1-${MAX_QUESTION_CHARS} characters` } };
  }

  if (!(await deps.allowQuestion(userId))) {
    return { status: 429, body: { error: `Daily coach limit reached (${DAILY_QUESTIONS} questions).` } };
  }

  const pending = await deps.pendingHands(userId);
  if (pending === null) return { status: 503, body: { error: "Please try again." } };

  const result = await runCoach({ question, ranges: deps.ranges, chunks: deps.chunks, pending, callModel: deps.callModel });
  return { status: 200, body: { answer: result.answer, sources: result.sources } };
}
