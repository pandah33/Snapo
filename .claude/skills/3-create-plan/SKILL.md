---
name: 3-create-plan
description: Create a structured implementation plan with status tracking from exploration findings
---

# Create Plan

User has explored a feature or task and needs a structured implementation plan. Capture decisions and create a trackable markdown document.

## Your Goal

Create a feature implementation plan with:
- Clear, minimal, concise steps
- Status tracking with emojis
- Overall progress percentage
- Critical decisions documented
- No extra scope beyond what was discussed

## How to Get There

**Review the conversation** to extract:
- What we're building and why (TLDR)
- Key decisions made during exploration
- Concrete implementation steps needed

**Ask clarifying questions** if gaps exist:
- What's the core feature?
- Any decisions that were made during exploration?
- What files/components are involved?

Keep questions minimal. The user already explored - you're just formalizing what was discussed.

**Structure the steps:**
- Break into logical phases
- Add subtasks where helpful
- Keep it modular and minimal
- No extra complexity or scope creep

## Behavior Rules

- Extract from conversation, don't invent scope
- Default all tasks to 🟥 To Do (0% progress)
- Maximum 5-7 main steps for most features
- Subtasks only when genuinely helpful
- Bullet points over paragraphs
- Be concise - this is a working document, not documentation

## Status Emojis

- 🟩 Done
- 🟨 In Progress
- 🟥 To Do

## Plan Template

Output the plan in this exact format:

```markdown
# Feature Implementation Plan

**Overall Progress:** `0%`

## TLDR
Short summary of what we're building and why.

## Critical Decisions
Key architectural/implementation choices made during exploration:
- Decision 1: [choice] - [brief rationale]
- Decision 2: [choice] - [brief rationale]

## Tasks

- [ ] 🟥 **Step 1: [Name]**
  - [ ] 🟥 Subtask 1
  - [ ] 🟥 Subtask 2

- [ ] 🟥 **Step 2: [Name]**
  - [ ] 🟥 Subtask 1
  - [ ] 🟥 Subtask 2
```

## Output

After generating, ask the user where to save the plan:
- Suggest `docs/plans/[feature-name]-plan.md` as default location
- Or let them specify a different path
- Create the file once confirmed

## Important Reminders

- This is plan creation, NOT implementation
- No building yet - just the clear plan document
- Respect what was discussed - no extra scope
