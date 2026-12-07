# Analyze Project

## Description
Build the architecture baseline AB Method plans against: domain language, tech stack, frontend and backend patterns, and the app's seams. Optionally turns the seams into runnable checks in the repo's own toolchain.

## Usage
```
/analyze-project
```

## Behavior
Loads and executes the analyze-project workflow from `.ab-method/core/analyze-project.md`.

It deploys 5 subagents in parallel to produce:
1. `UBIQUITOUS_LANGUAGE.md` (root): flat domain glossary
2. `CONTEXT.md` (root): bounded-context overview (or `CONTEXT-MAP.md` + per-context files for multi-context repos)
3. `docs/architecture/tech-stack.md`: stack, entry points, external services, constraints, testing
4. `docs/architecture/frontend/` and `docs/architecture/backend/`: `index.md` + one small file per topic
5. `docs/seams/`: `index.md` + one doc per seam found

**Seam checks (opt-in).** It asks whether to enforce the seams. On yes, each seam's Check becomes a lint rule or architecture test in the repo's own language and tooling, wired into its lint or test command, and the run reports what already goes around each seam. The answer is recorded as `seam_checks.enabled` in `.ab-method/structure/index.yaml`. Option `[6] Seam checks only` does this for a repo that already has `docs/seams/`.

Every doc stays within the word budgets in `.ab-method/structure/index.yaml`, checked by `check-docs` before the workflow reports.

These are **first drafts**. To sharpen the domain language and capture decisions as ADRs, run `/domain-model` afterwards.

## Alternative Usage
```
/ab-master analyze-project
```
