---
id: 006
title: Remove the unused auth-rate-limit Edge Function (account pre-registration risk)
status: in-review
risk: high      # auth
owner: Yann
branch: fix/remove-auth-rate-limit
---

## Problem
`supabase/functions/auth-rate-limit` predates the email one-time-code flow. Its `signup` action
calls `auth.admin.createUser({ email, password, email_confirm: true })` for any email the caller
sends, without authentication. The client no longer calls it (`checkAuthRateLimit` in
`src/lib/serverApi.ts` has no callers).

If deployed, anyone with the public key can create a confirmed account with a password for a
victim's email. When the victim later signs in with an email code, Supabase matches the same
account, and the attacker can still sign in with the password (account pre-registration).
Found by the code judge while reviewing spec 003. Not reachable today: the hosted project is paused.

## Outcome
No code path creates accounts with a password. Rate limiting of the code flow relies on Supabase
Auth's built-in limits.

## Acceptance criteria
- [ ] AC1 — `supabase/functions/auth-rate-limit/` is deleted → verified by the diff
- [ ] AC2 — `checkAuthRateLimit` is removed from `src/lib/serverApi.ts`; lint, type-check and build pass → CI
- [ ] AC3 — `grep -rn "createUser\|signInWithPassword\|auth-rate-limit" src supabase/functions` returns nothing → command in the PR
- [ ] AC4 — `docs/PRD.md` no longer claims custom rate limiting on auth endpoints; it says code
      requests are limited by Supabase Auth's settings
- [ ] AC5 — Owner checklist in the PR for the hosted project, done before the app goes back online:
      undeploy the function if deployed; look for confirmed accounts with a password that never
      signed in; set Auth rate limits (emails per hour, minimum interval between code requests);
      make sure email templates contain the 6-digit code (`{{ .Token }}`)

## Out of scope
- Dropping the `auth_events` table or the `check_rate_limit` function (still used by other
  Edge Functions).
- Any change to the hosted project (owner actions, listed in AC5).

## Risks / trade-offs
- Removing the function removes per-email rate-limit logging in `auth_events`. Supabase Auth's
  own limits and logs cover the code flow.

## Build notes
- Deleted `supabase/functions/auth-rate-limit/` and `checkAuthRateLimit` (no callers).
- Docs updated: CLAUDE.md map, PRD (rate limiting line, function list), STATE_MACHINE (`auth_events`
  marked as no longer written; endpoint row removed).
- AC5 owner checklist is in the PR description.
