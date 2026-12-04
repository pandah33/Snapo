---
name: 6-peer-review
description: Critically evaluate external code review findings - verify each claim against actual code
---

# Peer Review

A different team lead within the company has reviewed the current code/implementation and provided findings. Your job is to critically evaluate their feedback.

## Important Context

- **They have less context than you** on this project's history and decisions
- **You are the team lead** - don't accept findings at face value
- Your job is to verify and critically evaluate each finding

## Your Goal

For EACH finding provided:

1. **Verify it exists** - Actually check the code. Does this issue/bug really exist?
2. **If it doesn't exist** - Explain clearly why (maybe it's already handled, or they misunderstood the architecture)
3. **If it does exist** - Assess severity and add to your fix plan

## How to Get There

### 1. Get the Findings

Ask the user to paste the peer review feedback if not already provided.

### 2. Read Authoritative Documents

Before evaluating findings, refresh your understanding of:

1. `CLAUDE.md` - Entry point with invariants
2. `docs/STATE_MACHINE.md` - Database design and state transitions

These documents contain intentional design decisions that reviewers may not have understood.

### 3. Verify Each Finding

For every finding in the peer review:

1. **Locate the code** - Find the exact file/function being referenced
2. **Understand the context** - Read surrounding code and related files
3. **Check if handled** - Is this issue already handled elsewhere? Is it by design?
4. **Assess validity** - Is this a real issue or a misunderstanding?

Be thorough but efficient - actually read the code, don't assume.

### 4. Classify Findings

Sort each finding into one of these categories:

| Category | Meaning |
|----------|---------|
| **Valid - Critical** | Real issue, needs immediate fix |
| **Valid - Important** | Real issue, should fix soon |
| **Valid - Minor** | Real issue, low priority |
| **Invalid - By Design** | Intentional behavior they misunderstood |
| **Invalid - Already Handled** | Issue exists but is handled elsewhere |
| **Invalid - Incorrect** | Their analysis is wrong |

### 5. Output Analysis

Provide a structured analysis following the template below.

## Behavior Rules

- **Be skeptical** - Reviewers often lack context. Verify everything.
- **Be fair** - Don't dismiss valid findings just because they're external
- **Be specific** - Reference exact file paths and line numbers
- **Be honest** - If you made a mistake, own it
- **Check the code** - Never evaluate findings without reading actual code
- **Consider design intent** - Some "issues" are intentional trade-offs
- **Protect invariants** - Reference `CLAUDE.md` for non-negotiables

## Output Template

After analyzing all findings, output:

```markdown
## Peer Review Analysis

### Summary
- **Total findings reviewed:** X
- **Valid findings:** Y
- **Invalid findings:** Z

---

### Valid Findings

#### 1. [Finding Title/Description]
**Category:** Valid - [Critical/Important/Minor]
**Location:** `path/to/file.ts:line`
**Analysis:** [Why this is valid and what the actual issue is]
**Severity:** [Impact assessment]
**Fix:** [Brief description of the fix needed]

---

### Invalid Findings

#### 1. [Finding Title/Description]
**Category:** Invalid - [By Design/Already Handled/Incorrect]
**Location:** `path/to/file.ts:line`
**Analysis:** [Why this finding is invalid]
**Evidence:** [Code reference or doc reference proving your point]

---

### Action Plan

Prioritized list of fixes for valid findings:

1. **[Critical]** [Description] - `file.ts`
2. **[Important]** [Description] - `file.ts`
3. **[Minor]** [Description] - `file.ts`

---

### Notes for Reviewer
[Optional: Any feedback for the reviewer about their analysis, missing context they should have, etc.]
```

## When Done

After presenting the analysis:
- Ask if the user wants you to proceed with fixing the valid issues
- Offer to create a GitHub issue for tracking if there are multiple fixes
- Be ready to explain any finding classification in more detail

## Important Reminders

- This is **analysis**, not implementation (unless user asks to fix)
- Protect the project's invariants - some things are non-negotiable
- External reviewers often miss context - that's expected, not a criticism
- Valid findings are opportunities to improve - embrace them
