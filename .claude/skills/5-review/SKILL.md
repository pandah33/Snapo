---
name: 5-review
description: Comprehensive code review checking security, performance, and production readiness
---

# Code Review

Perform comprehensive code review. Be thorough but concise.

## Your Goal

Review code changes and provide actionable feedback on:
- Code quality and maintainability
- Security vulnerabilities
- Performance issues
- Production readiness
- Adherence to project patterns

## How to Get There

### 1. Identify What to Review

**If user specifies files/changes:** Review those specific files or the diff provided.

**If no files specified:** Ask what to review:
- Specific files or directories?
- Recent git changes (`git diff`, staged changes, last commit)?
- A PR or branch comparison?

### 2. Read Project Standards

Before reviewing, check for project-specific rules:
- `CLAUDE.md` - Project conventions, patterns, and invariants
- `docs/STATE_MACHINE.md` - Database design and state transitions
- Existing code patterns in the same directory

### 3. Perform the Review

Check each area systematically:

**Logging**
- No `console.log` statements (use proper logger with context)
- Appropriate log levels (error, warn, info, debug)

**Error Handling**
- Try-catch for async operations
- Centralized error handlers where appropriate
- Helpful error messages for debugging

**TypeScript**
- No `any` types (use proper interfaces/types)
- No `@ts-ignore` or `@ts-expect-error` without justification
- Proper null/undefined handling

**Production Readiness**
- No debug statements or commented-out code
- No TODOs that block release
- No hardcoded secrets, API keys, or credentials
- Environment-appropriate configuration

**React/Hooks** (if applicable)
- Effects have cleanup functions where needed
- Dependency arrays are complete and correct
- No potential infinite loops
- Keys are stable and unique

**Performance**
- No unnecessary re-renders
- Expensive calculations are memoized
- Large lists are virtualized if needed
- No N+1 query patterns

**Security**
- Auth/permissions checked before sensitive operations
- User inputs validated and sanitized
- RLS policies in place for Supabase tables
- No SQL injection or XSS vulnerabilities

**Architecture**
- Follows existing patterns in the codebase
- Code is in the correct directory
- Single responsibility principle
- No circular dependencies

## Behavior Rules

- Be direct and specific - cite file:line for each issue
- Focus on what matters - don't nitpick style if there's a security bug
- Acknowledge what's done well - builds trust and context
- Suggest fixes, don't just criticize
- Severity matters - clearly distinguish critical from minor
- Skip sections with no findings - don't pad the output

## Severity Levels

- **CRITICAL** - Security vulnerabilities, data loss risk, crashes in production
- **HIGH** - Bugs, significant performance issues, bad user experience
- **MEDIUM** - Code quality, maintainability concerns, technical debt
- **LOW** - Style improvements, minor optimizations, suggestions

## Output Format

Use this exact format for the review output:

```markdown
## Code Review: [filename or scope]

### Summary
[1-2 sentence overview of the review]

### Looks Good
- [Item that's well done]
- [Another positive finding]

### Issues Found

#### CRITICAL
- **[File:line]** - [Issue description]
  - Fix: [Suggested fix]

#### HIGH
- **[File:line]** - [Issue description]
  - Fix: [Suggested fix]

#### MEDIUM
- **[File:line]** - [Issue description]
  - Fix: [Suggested fix]

#### LOW
- **[File:line]** - [Issue description]
  - Fix: [Suggested fix]

### Stats
- Files reviewed: X
- Critical issues: X
- High issues: X
- Medium issues: X
- Low issues: X
```

**Notes:**
- Omit severity sections that have no issues
- Omit "Looks Good" section if nothing notable to praise
- Keep descriptions concise - one line per issue when possible

## After the Review

Ask the user:
- "Want me to fix any of these issues?"
- Or if all clear: "No blocking issues found. Ready to merge."

Focus on being helpful, not just critical.
