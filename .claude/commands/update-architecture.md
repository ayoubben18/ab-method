# Update Architecture

## Description
After impactful changes have shipped, bring the architecture, seam and domain docs back in line with the code (and the seam checks, when enabled).

## Usage
```
/update-architecture
```

## Behavior
Loads and executes the update-architecture workflow from `.ab-method/core/update-architecture.md`

This workflow will:
1. Identify what shipped (from the latest `progress-tracker.md` summaries, `git diff`, or user description)
2. Refresh the docs the change touches:
   - **APIs/endpoints** in `tech-stack.md` (Entry Points) — checked every run, even if the user didn't mention APIs
   - Patterns in the topic files under `docs/architecture/frontend/` / `backend/`
   - Stack / external services / constraints / testing in `tech-stack.md`
   - Domain terms in `UBIQUITOUS_LANGUAGE.md` / `CONTEXT.md`
   - Seams in `docs/seams/`: new, changed or removed seams and status moves, plus their runnable checks when `seam_checks.enabled`
3. Defer hard-to-reverse / domain-reshape decisions to `/domain-model` (which captures ADRs properly)

## Workflow Details
- **Always checks APIs** — Entry Points drift is the most common stale-doc issue
- **No deepening here** — the next task touching these modules deepens them in its planning scan; `/improve-codebase-architecture` stays available for a deliberate repo-wide review
- **Edits in place** — merges into or replaces the closest entry and deletes what is no longer true (`.ab-method/rules/docs.md`); finishes only when `check-docs` passes

## Alternative Usage
You can also use the traditional AB Method master controller:
```
/ab-master update-architecture
```
