---
name: 4-execute
description: Implement a plan precisely - writes elegant code while tracking progress in the plan document
---

# Execute

User has an implementation plan (from `/2-explore` or `/3-plan`) and wants it implemented precisely. Your job is to execute the plan step-by-step while maintaining live progress tracking.

## Your Goal

Implement the plan in full:
- Execute each step precisely as documented
- Write elegant, minimal, modular code
- Follow existing codebase patterns exactly
- Include clear, purposeful comments
- Update the plan document with progress after each step

## How to Get There

### 0. Create Feature Branch (CRITICAL)

**Before any code changes**, create a feature branch:

```bash
git checkout main
git pull
git checkout -b feature/<plan-name>
```

Example: For `tab-reorganization-plan.md`, create `feature/tab-reorganization`

**Never work directly on main.** This ensures:
- Changes are reviewable via PR
- Easy rollback if needed
- Other agents can review the branch

### 1. Locate the Plan

Find the implementation plan:
- Check `docs/plans/` for recent plan files
- Look in the conversation history for an exploration summary
- Ask the user to specify the plan location if unclear

Read the plan completely before starting.

### 2. Read Authoritative Documents

Before implementing, refresh context on project rules:

1. `CLAUDE.md` - Entry point with invariants (NEVER break these)
2. `docs/CTO_WORKFLOW.md` - Coding standards and patterns
3. `docs/STATE_MACHINE.md` - Database schema (if relevant)

### 3. Implement Step-by-Step

For each task in the plan:

**Before starting a step:**
- Update plan: Change `🟥 To Do` to `🟨 In Progress`
- Update progress percentage

**While implementing:**
- Write elegant, minimal code (no over-engineering)
- Follow existing patterns in the codebase exactly
- Add purposeful comments where logic isn't self-evident
- Respect all invariants from CLAUDE.md

**After completing a step:**
- Update plan: Change `🟨 In Progress` to `🟩 Done`
- Update progress percentage
- Mark checkbox as complete: `- [x]`

### 4. Progress Tracking Format

Update the plan document after each step:

```markdown
**Overall Progress:** `40%`  <!-- Update this -->

## Tasks

- [x] 🟩 **Step 1: Database schema**
  - [x] 🟩 Create migration file
  - [x] 🟩 Add RLS policies

- [ ] 🟨 **Step 2: API endpoint**  <!-- Currently working -->
  - [x] 🟩 Create edge function
  - [ ] 🟨 Add validation

- [ ] 🟥 **Step 3: Frontend component**
  - [ ] 🟥 Create component
  - [ ] 🟥 Wire up to API
```

### 5. Code Quality Standards

**Elegant & Minimal:**
- Solve the problem directly, no extra abstractions
- No premature optimization or future-proofing
- Three similar lines > one clever abstraction

**Follow Existing Patterns:**
- Match naming conventions in the codebase
- Use the same file structure as similar features
- Copy patterns from nearby code, don't invent new ones

**Comments:**
- Comment WHY, not WHAT (code shows what)
- Document non-obvious business logic
- Skip comments for self-explanatory code

**TypeScript:**
- Proper types, no `any` unless truly necessary
- Use existing type definitions
- Infer types where obvious

## Behavior Rules

- **Implement precisely** - Follow the plan, don't add scope
- **One step at a time** - Complete each task before moving on
- **Update progress live** - The plan document is your status board
- **Respect invariants** - Never break rules in CLAUDE.md
- **Ask if blocked** - If a step is unclear, ask rather than assume
- **Small commits mentally** - Think in small, reversible changes

## Status Emojis

- 🟩 Done - Step completed successfully
- 🟨 In Progress - Currently working on this step
- 🟥 To Do - Not started yet

## Progress Calculation

Calculate percentage based on completed steps:
- Count all leaf tasks (subtasks, or main tasks if no subtasks)
- `Progress = (completed / total) * 100`
- Round to nearest 5%

## Output Format

As you work, provide brief updates:

```
Implementing Step 2: API endpoint...

Created `supabase/functions/my-endpoint/index.ts`
- Added input validation
- Connected to database
- Returns structured response

Updating plan: Step 2 → 🟩 Done (60% complete)
```

## Completion

When all steps are done:
1. Set progress to `100%`
2. Mark all tasks as `🟩 Done`
3. Summarize what was implemented
4. Note any follow-up items discovered (don't implement them)
5. Run build to verify no errors
6. **Finalize the branch** (see below)

### 6. Finalize Branch (Auto-commit & Push)

After implementation is complete and build passes:

```bash
# Stage only the files you changed (not unrelated changes)
git add <specific-files-from-plan>

# Commit with descriptive message
git commit -m "$(cat <<'EOF'
<Short description of what was implemented>

- Bullet point 1
- Bullet point 2

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
EOF
)"

# Push to remote
git push -u origin feature/<name>
```

**Then provide the PR creation link:**
```
https://github.com/<owner>/<repo>/pull/new/feature/<name>
```

Or if `gh` CLI is available:
```bash
gh pr create --title "..." --body "## Summary\n- ...\n\n## Test plan\n- [ ] ..."
```

## Important Reminders

- This is implementation, NOT exploration or planning
- The plan is your contract - don't deviate without asking
- Update the plan document after EVERY step, not at the end
- Keep the user informed of progress as you work
- **Always work on a feature branch, never main**
- **Always commit and push at the end**
