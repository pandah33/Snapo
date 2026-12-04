---
id: 003
title: Remove Google sign-in, keep the email one-time code
status: draft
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
- [ ] AC2 — No Google OAuth call remains in `src/` → verified by `grep -ri "provider: 'google'" src` returning nothing
- [ ] AC3 — Email one-time code sign-in still works end to end → manual check on a local Supabase
- [ ] AC4 — Terms and Privacy pages no longer mention Google sign-in, if they did

## Out of scope
- Disabling the Google provider in the hosted Supabase dashboard (owner action, listed in the PR).
- Changes to rate limiting or account deletion.

## Risks / trade-offs
- Existing users who only used Google can still sign in with the same email via a code,
  since Supabase links identities by email. To confirm on a local project before merge.
