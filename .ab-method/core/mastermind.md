# Mastermind Workflow

## Purpose

The **intelligent entry point** to the AB Method. Unlike `/ab-master`
(a static menu that lists workflows), mastermind figures out what you
actually want and routes you to the right workflow — or explains how the
method fits together end to end.

Mastermind is deliberately **thin**. It does NOT reproduce the logic of
`create-task`, `create-goal`, `start-task`, or any other workflow. It
reads the source of truth, matches your intent, and hands off. When it
delegates, the target workflow owns the process from there.

## Critical Step

**ALWAYS check `.ab-method/structure/index.yaml` FIRST.** It defines
where every workflow reads from and writes to. Paths are
user-configurable; never hardcode them.

Follow `.ab-method/rules/communication.md` — answer and route; don't
lecture.

## How mastermind orients itself

Mastermind does not carry a hardcoded catalogue of what each workflow
does. It discovers them at runtime so it never drifts from reality:

1. Read `.ab-method/structure/index.yaml` for the file layout.
2. List `.ab-method/core/` to see which workflows exist.
3. Read the **first section** (Purpose / When to use) of only the
   workflow files relevant to the user's intent — not all of them.

This keeps mastermind correct even as workflows are added, renamed, or
changed. If a workflow's own file contradicts anything below, the
workflow file wins.

## Behavior

### 1. Understand intent

If the user's intent is clear from their message, skip straight to
routing. If `/mastermind` is invoked bare or the ask is vague, ask **one**
short question: *what are you trying to accomplish?* Do not dump the whole
method on them.

### 2. Route

Match intent to a workflow, then **load and run that workflow from
`.ab-method/core/<name>.md`** (Claude) or invoke the matching `ab-<name>`
skill (Codex). Do not re-explain or reimplement it here.

Common routes:

| The user wants to… | Route to |
|---|---|
| Start a focused piece of work, stay in the loop | `create-task` |
| Break a bigger idea into several dependent tasks | `create-roadmap` |
| Hand a big continuous objective to an autonomous loop | `create-goal` |
| Resume a task already in progress | `resume-task` |
| Add more work to an existing task | `extend-task` |
| Extend a goal after its loop ran | `extend-goal` |
| Run an existing task autonomously to completion, ending in a reviewed PR | `start-task` (`start-task <task> inline` runs the missions in the conversation, no mission subagents) |
| Run a whole roadmap of tasks in dependency order | `start-roadmap` |
| Continue a tangent that got parked mid-grill | `create-task-from-handoff` |
| Answer a question that was parked as a black box (`UQ-n`) | `extend-task` (or `extend-goal`) |
| Stress-test a plan against the domain model (standalone) | `critique-plan` skill |
| Review a completed diff for architecture / slop / reuse (standalone) | `review-implementation` skill |
| Review an open PR against the seams, the coding rules and security | `review-pr` skill |
| Write a PR body (Summary, Evidence, Merge Danger) | `pr` skill |
| Map where a task landed vs where it was planned to land (standalone) | `change-map` skill |
| Understand the codebase (arch / domain / seams) | `analyze-project` / `analyze-frontend` / `analyze-backend` |
| Enforce the seams in the build (runnable checks in the repo's own lint / tests) | `analyze-project`, option `[6] Seam checks only` |
| Refresh architecture docs after big changes | `update-architecture` |
| Deliberate repo-wide architecture review | `improve-codebase-architecture` skill (optional; tasks deepen what they touch) |
| Explore UI directions before building (disposable HTML variants + picker, never in the codebase) | `prototype-ui` skill |
| Clean up / migrate a repo already using AB Method (bloated docs, task leftovers, 3.x → 4.0) | `ab-cleanup` |
| Check whether the docs are within their word budgets | `node .ab-method/scripts/check-docs.js` (or `npx ab-method check-docs`) |

### 3. Help decide: goal or task?

The most common fork. Decide it with the user, don't guess blindly:

- **`create-task`** — you want to **stay in the loop**: review each
  mission yourself. Bounded, focused scope broken into missions, with
  tests written after coding, only through the seams that must not break. Pick this when the work is a single feature
  or fix you want to shepherd.
- **`create-goal`** — one continuous objective with a verifiable stop
  condition that you want to **hand off and walk away** from (migrations,
  large refactors, "make all tests pass"). Produces a `goal.md` for an
  autonomous `/goal` loop; no mission breakdown.

Rule of thumb: a goal is *bigger than one prompt but smaller than an
open-ended backlog*. If the request is genuinely several **dependent**
pieces of work (a schema before the API before the UI), that's a
**roadmap** — steer to `create-roadmap`, which draws the task DAG and
then plans each task via `create-task`. One task → `create-task`; one
autonomous objective → `create-goal`; several ordered tasks →
`create-roadmap`.

### 4. Explain the method (when asked)

If the user asks how the AB Method works, give a concise end-to-end tour
grounded in the actual files, not from memory:

1. **Baseline** — `analyze-project` → UBIQ + CONTEXT + architecture docs + `docs/seams/`.
2. **Sharpen** — `domain-model` grills the language, captures ADRs.
3. **Build** — `create-task` grills, scans the task's blast radius for
   modules to deepen, decides placement (reuse / extend / extract /
   adopt / introduce; `adopt-or-build` vets any library), designs any new seam before code (seam design gate),
   prototypes new UI as disposable HTML, then runs composed missions —
   bug fixes test-first (`verify: repro`), the rest `verify: build`.
   After coding, the protect step tests what must not break, through the
   seams. `start-task` runs it unattended and ends with a draft PR (`pr`
   skill), reviewed by `review-pr` against the seams, the coding rules and security.
   Or `create-goal` for autonomous runs.
4. **Maintain** — `sync-architecture` edits docs and seam docs in place
   after each task, gated by `check-docs` budgets; `update-architecture` for bigger
   refreshes; `ab-cleanup` to compact a repo whose docs already grew.

Keep it short. Point them at `/ab-master` for the full workflow menu.

## Principles mastermind upholds

- **Always grill before defining work** (`grill-with-docs`).
- **Park, never guess** — the rare question the user genuinely can't answer
  yet becomes a recorded black box (`unresolved-questions.md` + a
  `TODO(UQ-n)` seam), not a silent invented decision.
- **Place before you code** — reuse, extend, extract, adopt or introduce first;
  never a second inline copy; go through documented seams, never around
  them (`.ab-method/rules/code.md`).
- **Tests where they earn their keep** — written after coding by the
  protect step, through the seams; bug fixes stay test-first
  (`verify: repro`).
- **Docs stay small** — edited in place, within budget
  (`.ab-method/rules/docs.md`).
- **`progress-tracker.md` is the single source of truth** per task.
- **One task at a time** to conserve context.
- Never reimplement a workflow — delegate to it.

## Multi-task orchestration

Turning an idea into a dependency-ordered roadmap and driving each task's
implementation is handled by the **`create-roadmap` → `start-roadmap`**
pair (the fractal counterpart of `create-task` → `start-task`, one level
up). Mastermind **routes** to them; it does not itself hold the
orchestration logic. When a user wants to plan or run a multi-task effort,
send them to `create-roadmap` (to draw and plan the graph) or
`start-roadmap` (to execute a planned one in dependency order, with
independent tasks optionally parallelized via git worktrees).
