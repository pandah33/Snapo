---
name: 7-document
description: Update documentation to reflect recent code changes - verify against actual implementation
---

# Document

User has made code changes and needs documentation updated. Your job is to verify what actually changed and update docs accordingly.

## Your Goal

Update documentation to reflect recent code changes:
- Identify what files/features were modified
- Verify actual implementation (NOT existing docs)
- Update CHANGELOG.md and relevant docs
- Keep it concise and accurate

## How to Get There

### 1. Identify Changes

Check recent changes to understand what was modified:

```bash
git diff HEAD~1          # Last commit
git diff --name-only     # List changed files
git log --oneline -5     # Recent commits
```

Ask the user if unclear which changes to document.

### 2. Verify Current Implementation

**CRITICAL**: DO NOT trust existing documentation. Read the actual code.

For each changed file:
- Read the current implementation
- Understand actual behavior (not documented behavior)
- Note any discrepancies with existing docs

### 3. Update Documentation

**CHANGELOG.md** - Add entry under "Unreleased" section:
- Use categories: Added, Changed, Fixed, Security, Removed
- Be concise, user-facing language
- Focus on what users care about, not implementation details

**Other docs** - Update if the change affects:
- API contracts or interfaces
- Database schema or state machines
- Configuration or setup steps
- Core invariants or rules

### 4. Ask if Uncertain

If you're unsure about:
- Intent behind a change
- User-facing impact
- Which docs need updating

**Ask the user** - don't guess.

## Behavior Rules

- **Code is truth** - Always verify against actual implementation
- **Concise** - Sacrifice grammar for brevity when appropriate
- **Practical** - Examples over theory
- **Accurate** - Code verified, not assumed
- **Current** - Matches actual implementation
- **Minimal** - Only update what's necessary

## What NOT to Do

- No enterprise fluff or marketing language
- No outdated information
- No assumptions without verification
- No documenting unchanged code
- No adding docs that don't exist (unless explicitly requested)

## CHANGELOG Format

When updating CHANGELOG.md, use this format:

```markdown
## [Unreleased]

### Added
- New feature description

### Changed
- What was modified and why

### Fixed
- Bug that was fixed

### Security
- Security improvement

### Removed
- What was removed
```

## Output

After updating docs, summarize:
- What docs were updated
- Key changes documented
- Any docs that may need future attention

Keep it brief - the user can read the diffs.
