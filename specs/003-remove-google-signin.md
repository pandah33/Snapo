---
id: 003
title: Remove Google sign-in, keep the email one-time code
status: in-review
risk: high      # auth
owner: Yann
branch: feat/email-only-auth
---

## Problem
Sign-in supports Google and an email one-time code. Google sign-in adds setup and
risk (OAuth configuration per environment) for little value at this stage.

## Outcome
Users sign in with an email one-time code only. No Google button, no Google code path.

## Acceptance criteria
- [ ] AC1 — Auth page shows only the email flow → verified by manual check in the PR
- [x] AC2 — No Google OAuth call remains in `src/` → verified by `grep -ri "provider: 'google'" src` returning nothing
- [ ] AC3 — Email one-time code sign-in still works end to end → manual check on a local Supabase
- [x] AC4 — Terms and Privacy pages no longer mention Google sign-in, if they did

## Out of scope
- Disabling the Google provider in the hosted Supabase dashboard (owner action, listed in the PR).
- Changes to rate limiting or account deletion.

## Risks / trade-offs
- Existing users who only used Google can still sign in with the same email via a code,
  since Supabase links identities by email. To confirm on a local project before merge.

## Build notes
- Code: removed the Google button, icon, handler and the "or" separator from `src/pages/Auth.tsx`.
  `AuthContext` had no Google-specific code.
- AC2 check: `grep -ri "provider: 'google'" src` returns nothing.
- AC4: Terms and Privacy never mentioned Google sign-in (Privacy only mentions authentication providers in general), so nothing to change.
- AC1 and AC3 (on-screen check, email code end to end) need a running Supabase project: pending
  owner check before merge. Also check that an email previously used with Google signs in to the
  same account (same user id, streak and XP).
- Account linking matches the exact email only: a Gmail variant (dots, `+tag`) of the Google email
  creates a new, empty account. Support note: use the exact email you used with Google.
- Leftovers outside this spec: the Lovable preview redirect rewrite in `Auth.tsx`
  (`getPublicRedirectOrigin`) and the unused `?mode=signup` in `Onboarding.tsx`; clean up later.
- Code judge (opus, risk: high) found a pre-existing account pre-registration risk in the unused
  `auth-rate-limit` Edge Function → spec 006.
