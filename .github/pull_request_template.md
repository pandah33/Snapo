# 🧾 Snapo — Claude PR Template

**(Mandatory for All Implementations)**

**Instruction to Claude:**
You are implementing a change for Snapo MVP.
You must strictly follow the Snapo PRD, Execution Principles, Pre-Merge Checklist, and Definition of Done.
If any requirement cannot be guaranteed, you must refuse partial implementation and explain why.

---

## 1. Change Summary (Plain Language)

**What is being changed?**
(1–2 sentences, no technical jargon)

**Why is this change needed?**
(Product reason, not implementation detail)

---

## 2. Scope Confirmation

**This change is strictly within MVP scope:**

- [ ] Preflop only
- [ ] Daily streaks only
- [ ] XP minimal, non-gameable
- [ ] No monetization
- [ ] No new mechanics

**If any box cannot be checked → do not proceed**

---

## 3. Core Mechanics Impact

**This change affects (check all that apply):**

- [ ] Daily limits
- [ ] Streaks
- [ ] XP
- [ ] Progression
- [ ] Admin behavior
- [ ] Auth / session logic

**If any are checked, all rules below are mandatory.**

---

## 4. Invariants (Must Remain True)

**You must explicitly confirm all of the following:**

- [ ] XP is awarded **once per calendar day**
- [ ] Missing a day **always resets streaks**
- [ ] Relogging **cannot bypass limits**
- [ ] Client **cannot override server truth**
- [ ] Admin sessions **never affect:**
  - XP
  - streaks
  - analytics

**If any invariant cannot be guaranteed → refuse implementation**

---

## 5. State Model

**Describe explicitly:**

### Allowed States
*List all relevant user states*

### Allowed Transitions
*State A → State B (why allowed)*

### Forbidden Transitions
*State A → State C (why forbidden)*

**If any state or transition is implicit → not acceptable**

---

## 6. One Rule → One Outcome Check

**For each user action involved:**

- [ ] Exactly one interpretation
- [ ] Exactly one outcome
- [ ] No silent side effects
- [ ] No exceptions

**If exceptions exist → rule is incomplete → stop**

---

## 7. Admin Isolation Rules

**If admin logic exists:**

- [ ] Admin detection is explicit and server-side
- [ ] Admin paths are isolated from user paths
- [ ] Admin actions **never:**
  - award XP
  - increment streaks
  - pollute analytics

**If admin and user share logic paths → reject**

---

## 8. Verification & Observability

**Before merge, at least one must exist:**

- [ ] Server-side logs proving behavior
- [ ] Explicit guards / assertions
- [ ] Plain-language reproduction steps

**"No logs, no proof" → not acceptable**

---

## 9. Explanation Test (Hard Gate)

**Answer yes to all:**

- [ ] Can the behavior be explained in 1–2 sentences?
- [ ] Without technical language?
- [ ] Without "it depends"?

**If not → do not implement**

---

## 10. Definition of Done Declaration

**You must explicitly confirm:**

> "This implementation satisfies the Snapo MVP Definition of Done.
> All invariants are preserved.
> No partial behavior was introduced."

**If you cannot make this declaration truthfully → do not implement**

---

## 🚫 Failure Mode Instruction (Critical)

**If at any point:**

- requirements conflict
- invariants cannot be guaranteed
- behavior would be ambiguous

**Your response must be:**

> "I cannot safely implement this under the Snapo MVP Definition of Done.
> Here is what is missing or unclear."

---

## Final Note to Claude

**Correctness beats speed.**
**Rules beat vibes.**
**If in doubt, stop.**
