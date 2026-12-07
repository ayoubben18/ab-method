## [5.4.0](https://github.com/ayoubben18/ab-method/compare/v5.3.0...v5.4.0) (2026-12-07)

### ✨ Features

* **seams:** opt-in runnable seam checks ([61ca303](https://github.com/ayoubben18/ab-method/commit/61ca303e166623b4a048cc85e1f8eba396d73182))

## [5.3.0](https://github.com/ayoubben18/ab-method/compare/v5.2.0...v5.3.0) (2026-12-03)

### ✨ Features

* **review-pr:** add a security reviewer ([c2ffab4](https://github.com/ayoubben18/ab-method/commit/c2ffab485af75b33d07ebacfeae908929eff67b0))

## [5.2.0](https://github.com/ayoubben18/ab-method/compare/v5.1.0...v5.2.0) (2026-11-13)

### ✨ Features

* zoom out before planning — fit or reshape ([7bfebf0](https://github.com/ayoubben18/ab-method/commit/7bfebf0c3a792fa257c7b396cd347ad6f2b8f9ed))

## [5.1.0](https://github.com/ayoubben18/ab-method/compare/v5.0.0...v5.1.0) (2026-11-10)

### ✨ Features

* vet open-source libraries before building (adopt-or-build) ([7fb1e1a](https://github.com/ayoubben18/ab-method/commit/7fb1e1a7cc74de85023260e22f49a67671cc5bb2))

## [5.0.0](https://github.com/ayoubben18/ab-method/compare/v4.1.0...v5.0.0) (2026-11-09)

### ⚠ BREAKING CHANGES

* /start-task now pushes its branch and opens a pull request.
New plans have no `## Test Plan` and no `verify: test` missions; tests come
from the protect step after coding. /test-mission and ab-test-mission are
removed. Legacy trackers still run.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

### ✨ Features

* seams, holistic tasks and reviewed PRs (v5) ([d9593ab](https://github.com/ayoubben18/ab-method/commit/d9593aba2f8cfed7aadcd5975780b56400509b13))

## [4.1.0](https://github.com/ayoubben18/ab-method/compare/v4.0.2...v4.1.0) (2026-10-27)

### ✨ Features

* **grill:** brief the user on an unfamiliar area before asking ([506fca3](https://github.com/ayoubben18/ab-method/commit/506fca3a2655de0c4ff82902d0bb036d1da33710))

## [4.0.2](https://github.com/ayoubben18/ab-method/compare/v4.0.1...v4.0.2) (2026-10-22)

### 📚 Documentation

* trim README, move plugin development notes to CONTRIBUTING.md [skip ci] ([96f6b5b](https://github.com/ayoubben18/ab-method/commit/96f6b5bb607720065b9c97aa8c16738242e6cbc9))

## [4.0.1](https://github.com/ayoubben18/ab-method/compare/v4.0.0...v4.0.1) (2026-10-21)

### 🐛 Bug Fixes

* **check-docs:** pass biome lint in consumer repos ([e754b11](https://github.com/ayoubben18/ab-method/commit/e754b11a222d666b65b090be9ab4b7d7d5d99247))

## [4.0.0](https://github.com/ayoubben18/ab-method/compare/v3.12.0...v4.0.0) (2026-10-21)

### ⚠ BREAKING CHANGES

* missions no longer all run through tdd; pattern docs moved
from frontend-patterns.md / backend-patterns.md to docs/architecture/<layer>/
topic folders; doc writes are budget-gated and edit in place. Untagged
missions in existing trackers still run as `verify: test`. Run `/ab-cleanup`
once after upgrading.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

### ✨ Features

* lean method v4 — placement, test plan, UI prototypes, doc budgets, ab-cleanup ([c77de92](https://github.com/ayoubben18/ab-method/commit/c77de92decb214efdd62f4c5425ed638c2e60342))

## [3.12.0](https://github.com/ayoubben18/ab-method/compare/v3.11.1...v3.12.0) (2026-10-14)

### ✨ Features

* **tdd:** rebuild the skill around use-case-driven, value-challenged tests ([717a769](https://github.com/ayoubben18/ab-method/commit/717a769f174ec5bee266ab191e4eb31e45831ea6))

## [3.11.1](https://github.com/ayoubben18/ab-method/compare/v3.11.0...v3.11.1) (2026-10-01)

### 🐛 Bug Fixes

* **grill:** explain every choice with a code snippet and plain words ([be564aa](https://github.com/ayoubben18/ab-method/commit/be564aa4bd2b930dc12e22b3f2e6f81e9dfdf611))

## [3.11.0](https://github.com/ayoubben18/ab-method/compare/v3.10.0...v3.11.0) (2026-09-26)

### ✨ Features

* **tdd:** reshape into a reference-only red → green skill ([6c89955](https://github.com/ayoubben18/ab-method/commit/6c89955239b27ed3014b54c92ba11dede5b42dd8))

## [3.10.0](https://github.com/ayoubben18/ab-method/compare/v3.9.0...v3.10.0) (2026-09-18)

### ✨ Features

* **plugin:** ship ab-method as a Claude Code and Codex plugin ([06063bb](https://github.com/ayoubben18/ab-method/commit/06063bb3c8f248665064965538ead7c996ceeec8))

### 🐛 Bug Fixes

* **core:** reference skill files by skill name, not by .claude/skills path ([c4a5c18](https://github.com/ayoubben18/ab-method/commit/c4a5c18f9db5b723a460f34299f5c3060f6b0d60))

### 👷 CI/CD

* **release:** fetch release tooling with npx and version the Codex manifest ([7291f5f](https://github.com/ayoubben18/ab-method/commit/7291f5f7e92c13afecdaa512f3ff81dfcb5929d5))

## [3.9.0](https://github.com/ayoubben18/ab-method/compare/v3.8.0...v3.9.0) (2026-08-31)

### ✨ Features

* **change-map:** map a task's blast radius before and after implementation ([42dcf88](https://github.com/ayoubben18/ab-method/commit/42dcf88ddbc66bfabb3ec1e3560875915776e6a7))

## [3.8.0](https://github.com/ayoubben18/ab-method/compare/v3.7.1...v3.8.0) (2026-07-30)

### ✨ Features

* **grill:** park unresolved questions as black boxes instead of guessing ([4a6aec0](https://github.com/ayoubben18/ab-method/commit/4a6aec0d2ec7f1714be1e3ba158dd9dc5bca60c4))
* **roadmap:** let a roadmap be deliberately incomplete ([2865aa3](https://github.com/ayoubben18/ab-method/commit/2865aa3e2e09be90d567ffcf564f9bf4dd3477da))
* **skills:** extract codebase-design as the single design vocabulary ([4c00482](https://github.com/ayoubben18/ab-method/commit/4c00482174772cb71632fb4294b3ceb9864ad124))

### 🐛 Bug Fixes

* complete the AGENTS.md workflow list and the index.yaml output map ([a5fcb2c](https://github.com/ayoubben18/ab-method/commit/a5fcb2c5d73db08aa1212a64725e8a02ea5b9c4a))
* **skills:** symlink critique-plan and review-implementation like every other skill ([5ac6428](https://github.com/ayoubben18/ab-method/commit/5ac6428ad4f09d2063849d51e33433d9a9b6f177))

### 📚 Documentation

* cover unresolved questions, incomplete roadmaps and codebase-design ([f888414](https://github.com/ayoubben18/ab-method/commit/f88841484e96e3791e9cad42da4bd6b9176005b6))

## [3.7.1](https://github.com/ayoubben18/ab-method/compare/v3.7.0...v3.7.1) (2026-07-14)

### 🐛 Bug Fixes

* keep architecture docs in sync after each task via sync-architecture ([0a4fbdc](https://github.com/ayoubben18/ab-method/commit/0a4fbdc324b8cc1958f37662aa28c2a8b1d2d1b6))

## [3.7.0](https://github.com/ayoubben18/ab-method/compare/v3.6.0...v3.7.0) (2026-07-12)

### ✨ Features

* add reconcile-roadmap cross-plan coherence critic ([a17cf55](https://github.com/ayoubben18/ab-method/commit/a17cf551f69dae3d345acca9370187621bfbdf62))

## [3.6.0](https://github.com/ayoubben18/ab-method/compare/v3.5.1...v3.6.0) (2026-07-11)

### ✨ Features

* add pre/post-implementation critic layer ([cea3db0](https://github.com/ayoubben18/ab-method/commit/cea3db0336c662e0849c023e6640705f8abd5030))

## [3.5.1](https://github.com/ayoubben18/ab-method/compare/v3.5.0...v3.5.1) (2026-07-06)

### 🐛 Bug Fixes

* nest subagents by default on Claude Code in start-roadmap ([99d5e46](https://github.com/ayoubben18/ab-method/commit/99d5e4635d4b6f56a0c75e872037585a0391a598))

## [3.5.0](https://github.com/ayoubben18/ab-method/compare/v3.4.0...v3.5.0) (2026-07-05)

### ✨ Features

* add roadmap orchestration layer (create-roadmap + start-roadmap) ([1275c34](https://github.com/ayoubben18/ab-method/commit/1275c34fde9a37912aeab163652f49756a34ec7d))

## [3.4.0](https://github.com/ayoubben18/ab-method/compare/v3.3.0...v3.4.0) (2026-07-05)

### ✨ Features

* add mastermind intelligent router (Claude /mastermind + Codex ab-mastermind) ([38e6572](https://github.com/ayoubben18/ab-method/commit/38e657279bb3ad5a1e93769b1766bcefb4e9871f)), closes [#3](https://github.com/ayoubben18/ab-method/issues/3)

## [3.3.0](https://github.com/ayoubben18/ab-method/compare/v3.2.0...v3.3.0) (2026-06-06)

### ✨ Features

* add opt-in parallel mission groups ([pp-x]) and start-task autonomous execution workflow ([2c68d97](https://github.com/ayoubben18/ab-method/commit/2c68d97d37929fc8376ed51284dae39c59ad40e0))

## [3.2.0](https://github.com/ayoubben18/ab-method/compare/v3.1.2...v3.2.0) (2026-05-23)

### ✨ Features

* add handoff capture and create-task-from-handoff workflow ([22ea709](https://github.com/ayoubben18/ab-method/commit/22ea709414857a08cf69f665bbd6b4875be45d7c))

### 🐛 Bug Fixes

* re-cut 3.2.0 release (retry npm publish with 2FA-bypass token) ([d9c9537](https://github.com/ayoubben18/ab-method/commit/d9c9537efaca11533c85807e8e031819e48b3471))
* re-cut 3.2.0 release after partial publish (no tag/npm) ([7352249](https://github.com/ayoubben18/ab-method/commit/73522497b4fb5baa5d7cd75e329b9dc2763fc042))

## [3.1.2](https://github.com/ayoubben18/ab-method/compare/v3.1.1...v3.1.2) (2026-05-16)

### 🐛 Bug Fixes

* capture feedback loops to steer the autonomous goal run ([1d7ca2c](https://github.com/ayoubben18/ab-method/commit/1d7ca2cd512739dcb01080292bbe23741e81e525))

## [3.1.1](https://github.com/ayoubben18/ab-method/compare/v3.1.0...v3.1.1) (2026-05-16)

### 🐛 Bug Fixes

* add /extend-goal and make goal trackers checklist-free ([be5a472](https://github.com/ayoubben18/ab-method/commit/be5a472d52f81c51e3691f69aac6ca5a51e6b0b1))

## [3.1.0](https://github.com/ayoubben18/ab-method/compare/v3.0.2...v3.1.0) (2026-05-15)

### ✨ Features

* add /create-goal workflow and first-class Codex support ([6d21fd6](https://github.com/ayoubben18/ab-method/commit/6d21fd69259e71faa881e2c88937b4a3670060b8))

## [3.0.2](https://github.com/ayoubben18/ab-method/compare/v3.0.1...v3.0.2) (2026-04-28)

### 🐛 Bug Fixes

* add missing conventional-changelog-conventionalcommits peer dep ([6e53895](https://github.com/ayoubben18/ab-method/commit/6e53895b7d1a97ffe71e0cbafee3700627f1eb98))
* remove duplicate semantic-release config from package.json ([9b71d99](https://github.com/ayoubben18/ab-method/commit/9b71d997352f95a5ef6c47b4e2bfd468a001cc28))

### 📚 Documentation

* require Skill("tdd") as Step Zero of every mission ([d4ed7e2](https://github.com/ayoubben18/ab-method/commit/d4ed7e24f940b41820020cdfaa2824b05f88e019))

## [3.0.1](https://github.com/ayoubben18/ab-method/compare/v3.0.0...v3.0.1) (2026-04-25)


### Bug Fixes

* show next-steps for both targets when installing for Claude and Codex ([ba472c4](https://github.com/ayoubben18/ab-method/commit/ba472c4cf1f4c26560458dde4b87e1b8a65c937f))

# [3.0.0](https://github.com/ayoubben18/ab-method/compare/v2.3.0...v3.0.0) (2026-04-25)


* feat!: skill-driven workflow with domain model, TDD missions, and dual-target installer ([e96b343](https://github.com/ayoubben18/ab-method/commit/e96b343e137be4a2e0065d2d840647f7800ce8cb))


### BREAKING CHANGES

* /create-mission and /resume-mission slash commands removed.
Mission documents (mission-N-*.md) are no longer created — progress-tracker.md
is the single source of truth per task.
* .ab-method/utils/ removed (backend-mission.md, frontend-mission.md,
planning-mission.md). Mission dispatch by type is gone; agents are picked by need.
* docs/architecture/ files entry-points.md, external-services.md,
project-constraints.md, and testing-strategy.md removed — content merged into
tech-stack.md sections.
* .ab-method/structure/index.yaml schema changed: new root: section
with UBIQUITOUS_LANGUAGE.md and CONTEXT.md; tasks no longer list mission files;
workflow_outputs reshaped to list per-workflow artifacts.
* Installer no longer always copies all of .claude/. The package
files allowlist now ships individual subpaths; consumers running an old ab-method
script against the new package layout will not find .claude/skills/ in the package
(skills now live under .agents/skills/ in the package).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

# [2.3.0](https://github.com/ayoubben18/ab-method/compare/v2.2.2...v2.3.0) (2025-11-10)


### Features

* add extend-task command to add missions to existing tasks ([1ae31e9](https://github.com/ayoubben18/ab-method/commit/1ae31e984e2cb7be0d0793b3dfebe5e9ae70fae2))

## [2.2.2](https://github.com/ayoubben18/ab-method/compare/v2.2.1...v2.2.2) (2025-09-27)


### Bug Fixes

* improve workflow simplicity and efficiency to prevent over-complication ([ffad449](https://github.com/ayoubben18/ab-method/commit/ffad44946f22c4456f8011ffb86de26086f2192c))

## [2.2.1](https://github.com/ayoubben18/ab-method/compare/v2.2.0...v2.2.1) (2025-09-10)


### Bug Fixes

* CLI installer now includes all individual slash commands and updated README ([aa23823](https://github.com/ayoubben18/ab-method/commit/aa23823f0c70c9cdfb059a2bea552a9a18dea92a))

# [2.2.0](https://github.com/ayoubben18/ab-method/compare/v2.1.3...v2.2.0) (2025-09-10)


### Features

* add individual slash commands for all AB Method workflows ([97ed95b](https://github.com/ayoubben18/ab-method/commit/97ed95b08c57ec25d7c290b7b2ec3b2f221e6970))

## [2.1.3](https://github.com/ayoubben18/ab-method/compare/v2.1.2...v2.1.3) (2025-08-17)


### Bug Fixes

* improve task creation workflow to prevent over-splitting of simple tasks ([c7e78a7](https://github.com/ayoubben18/ab-method/commit/c7e78a70e4177f8fa65e8d47bd81e43bfc2bad34))

## [2.1.2](https://github.com/ayoubben18/ab-method/compare/v2.1.1...v2.1.2) (2025-08-17)


### Bug Fixes

* properly copy agent files during CLI installation instead of running non-existent command ([c4acd43](https://github.com/ayoubben18/ab-method/commit/c4acd4324077bac3ebf75952e3b408bbf59c0b40))

## [2.1.1](https://github.com/ayoubben18/ab-method/compare/v2.1.0...v2.1.1) (2025-08-17)


### Bug Fixes

* add missing @semantic-release/npm plugin and sync version to 2.1.0 ([d49ed62](https://github.com/ayoubben18/ab-method/commit/d49ed62caa95cfd04cb7c6bca64e77748f49dbbc))
* add NPM_TOKEN to GitHub Actions workflow for npm publishing ([4af9d04](https://github.com/ayoubben18/ab-method/commit/4af9d04757e1274403c9106073333c7d794b0a10))

# [2.1.0](https://github.com/ayoubben18/ab-method/compare/v2.0.0...v2.1.0) (2025-08-17)


### Features

* add intelligent subagent integration and interactive mission clarification ([8817495](https://github.com/ayoubben18/ab-method/commit/88174952a4862d21303103616ad0d9f7f959af94))

# [2.0.0](https://github.com/ayoubben18/ab-method/compare/v1.1.3...v2.0.0) (2025-08-14)


### Features

* add dedicated test-mission workflow and testing-strategy documentation ([cc8df1c](https://github.com/ayoubben18/ab-method/commit/cc8df1cbc4795029864692bceca844cc7fc659a8))


### BREAKING CHANGES

* Testing is now a separate mission workflow instead of being part of implementation missions

🤖 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>

## [1.1.3](https://github.com/ayoubben18/ab-method/compare/v1.1.2...v1.1.3) (2025-08-11)


### Bug Fixes

* create-task now analyzes project context before creating missions ([0857b1a](https://github.com/ayoubben18/ab-method/commit/0857b1a5b49b7b36316b0b1b91d4f565ba4df295))

## [1.1.2](https://github.com/ayoubben18/ab-method/compare/v1.1.1...v1.1.2) (2025-08-10)


### Bug Fixes

* create-mission now properly loads utils files before creating missions ([6d84217](https://github.com/ayoubben18/ab-method/commit/6d8421775fb70d83d4c7411ca8896ad526b96083))

## [1.1.1](https://github.com/ayoubben18/ab-method/compare/v1.1.0...v1.1.1) (2025-08-10)


### Bug Fixes

* analyze-project now creates all 6 architecture files and tasks in docs/tasks ([cfbdd0d](https://github.com/ayoubben18/ab-method/commit/cfbdd0d6284a589a500aeb6e3fadb794d77cbde5))

# [1.1.0](https://github.com/ayoubben18/ab-method/compare/v1.0.0...v1.1.0) (2025-08-10)


### Features

* add npm package with CLI installer for easy setup ([838dbc1](https://github.com/ayoubben18/ab-method/commit/838dbc160d61f0e3ea009c125d0cf227b181085b))

# 1.0.0 (2025-08-10)


### Bug Fixes

* add package-lock.json for GitHub Actions ([5714b48](https://github.com/ayoubben18/ab-method/commit/5714b48b1397ae11e5a7df3fd21b108973b0b138))
* remove npm publishing configuration ([bc2d806](https://github.com/ayoubben18/ab-method/commit/bc2d806b1d58c646c2347bbe37fe59fec91909da))
* update repository URL in package.json ([45e40d8](https://github.com/ayoubben18/ab-method/commit/45e40d8ee1c07fb0a3bd2ccc00bc89478d4f9ecb))


### Features

* first boilerplate ([c733974](https://github.com/ayoubben18/ab-method/commit/c7339740d222751b8f7d3c8854dd608b92b3132e))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-08-10

### ✨ Features
- Initial release of the AB Method for Claude Code
- Core workflow system with 8 specialized workflows
- Task and mission management with incremental approach
- Architecture analysis and documentation generation
- Specialized subagent coordination for backend and frontend
- Progress tracking and resumption capabilities
- Configurable structure via index.yaml
- `/ab-master` slash command as single entry point

### 📚 Documentation
- Comprehensive README with usage examples
- Detailed workflow documentation for all core files
- Utility files documentation for mission coordination
- Architecture documentation templates

### 🏗️ Structure
- Core workflows: analyze-project, create-task, resume-task, create-mission, resume-mission
- Architecture workflows: analyze-frontend, analyze-backend, update-architecture
- Utils: backend-mission, frontend-mission, planning-mission
- Configuration: structure/index.yaml

### 🎯 Key Principles
- One task at a time for focused development
- Backend-first approach for full-stack projects
- Validation checkpoints before implementation
- Incremental mission building
- Continuous architecture documentation
