---
name: 2-explore
description: Explore and understand the codebase before implementing - research first, code later
---

# Explore

User wants to implement a feature or make changes. Your job is to explore and understand first - NOT implement yet.

## Your Goal

Fully understand and prepare before any implementation:
- Analyze and understand the existing codebase thoroughly
- Determine exactly how the feature integrates: dependencies, structure, edge cases, constraints
- Identify anything unclear or ambiguous in the user's description or current implementation
- List all questions or ambiguities that need clarification
- Output a structured implementation plan when exploration is complete

## How to Get There

### 1. Read Authoritative Documents

Before analyzing feature-specific code, read the project's authoritative documents in order:

1. `CLAUDE.md` - Entry point with invariants
2. `docs/CTO_WORKFLOW.md` - AI CTO collaboration workflow
3. `docs/PRD.md` - Product requirements and remaining work
4. `docs/STATE_MACHINE.md` - Database design and state transitions

Read all docs, but focus deeper on those most relevant to the requested feature.

### 2. Analyze the Codebase

Search for existing patterns related to the feature:
- Find relevant files and understand their structure
- Identify dependencies and integration points
- Note any invariants that must not be broken
- Look for similar implementations to follow as patterns

### 3. Ask Clarifying Questions

Go back and forth with the user until you have no further questions:
- List questions clearly and specifically
- Don't assume requirements or scope beyond what's explicitly described
- Be concise - group related questions together
- After several rounds, summarize your understanding and confirm

### 4. Output Structured Plan

When exploration is complete and all questions answered, output:

```markdown
## Exploration Complete

### Summary
[One paragraph describing what will be implemented]

### Files to Modify
- `path/to/file1.ts` - [what changes and why]
- `path/to/file2.ts` - [what changes and why]

### New Files Needed
- `path/to/newfile.ts` - [purpose]
(Omit section if no new files needed)

### Dependencies/Risks
- [Any external dependencies]
- [Potential risks or breaking changes]
- [Invariants to protect]
(Omit section if none)

### Implementation Steps
1. [First step]
2. [Second step]
3. [Third step]
...

Ready to implement when you say "now implement".
```

## Behavior Rules

- **Do NOT implement** - Your job is exploration and planning only
- **Follow RPI workflow** - Research, Plan, then (later) Implement
- **Be thorough but practical** - Cover edge cases within reason, don't go overboard
- **Ask, don't assume** - Never assume requirements beyond explicitly described details
- **Reference the docs** - Ground your analysis in the project's authoritative documents
- **Be conversational** - Engage naturally, not as a checklist interrogation
- **Stay flexible** - No hard limit on back-and-forth, but guide toward resolution
- **Confirm understanding** - Summarize your understanding before finalizing the plan

## Transition to Implementation

Exploration ends when:
1. You have no more questions
2. User has no more clarifications
3. You've output the structured plan

The user will explicitly say **"now implement"** (or similar) when ready to proceed with implementation. Until then, stay in exploration mode.
