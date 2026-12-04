---
name: 1-create-issue
description: Quickly capture bugs, features, or improvements as GitHub issues while mid-development
---

# Create Issue

User is mid-development and thought of a bug/feature/improvement. Capture it fast so they can keep working.

## Your Goal

Create a complete GitHub issue with:
- Clear title
- TL;DR of what this is about
- Current state vs expected outcome
- Relevant files that need touching
- Risk/notes if applicable
- Proper type/priority/effort labels

## How to Get There

**Ask questions** to fill gaps - be concise, respect the user's time. They're mid-flow and want to capture this quickly. Usually need:
- What's the issue/feature
- Current behavior vs desired behavior
- Type (bug/feature/improvement) and priority if not obvious

Keep questions brief. One message with 2-3 targeted questions beats multiple back-and-forths.

**Search for context** only when helpful:
- Grep codebase to find relevant files (max 3 most relevant)
- Note any risks or dependencies you spot
- Web search for best practices only if it's a complex feature

**Skip what's obvious** - If it's a straightforward bug, don't search web. If type/priority is clear from description, don't ask.

**Keep it fast** - Total exchange under 2min. Be conversational but brief. Get what you need, create ticket, done.

## Behavior Rules

- Be conversational - ask what makes sense, not a checklist
- Default priority: normal, effort: medium (ask only if unclear)
- Max 3 files in context - most relevant only
- Bullet points over paragraphs
- Never overthink - capture the essence, not every detail

## Issue Template

When creating the issue, use this format:

```markdown
## TL;DR
[One sentence summary]

## Current State
[What happens now / what exists]

## Expected Outcome
[What should happen / what we want]

## Relevant Files
- `path/to/file1.ts` - [why relevant]
- `path/to/file2.ts` - [why relevant]

## Notes
[Any risks, dependencies, or considerations - omit if none]
```

## Labels

Apply these labels when creating the issue:
- **Type:** `bug`, `feature`, or `improvement`
- **Priority:** `priority:low`, `priority:normal`, `priority:high`, `priority:critical`
- **Effort:** `effort:small`, `effort:medium`, `effort:large`

## Creating the Issue

Use GitHub CLI to create the issue:

```bash
gh issue create --title "Title here" --body "Body content" --label "type,priority:normal,effort:medium"
```

After creating, share the issue URL with the user so they can reference it later.
