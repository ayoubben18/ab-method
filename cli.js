#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const COLORS = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
  white: '\x1b[37m'
};

function log(message, color = '') {
  console.log(`${color}${message}${COLORS.reset}`);
}

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => {
    rl.question(question, answer => {
      rl.close();
      resolve(answer);
    });
  });
}

function copyRecursiveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  // statSync (not lstatSync) follows symlinks — so symlinked source dirs
  // dereference into real copies at the destination.
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    for (const child of fs.readdirSync(src)) {
      copyRecursiveSync(path.join(src, child), path.join(dest, child));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

// The `seam_checks:` block of an index.yaml: the line and its indented body.
const SEAM_CHECKS_BLOCK = /^seam_checks:[^\n]*\n(?:[ \t]+[^\n]*\n)*/m;

// A reinstall overwrites index.yaml, but the seam_checks switch is the user's
// choice and their lint / tests already enforce it, so carry it over.
function readSeamChecks(indexPath) {
  if (!fs.existsSync(indexPath)) return null;
  const match = fs.readFileSync(indexPath, 'utf8').match(SEAM_CHECKS_BLOCK);
  return match ? match[0] : null;
}

function restoreSeamChecks(indexPath, block) {
  if (!block || !fs.existsSync(indexPath)) return;
  const text = fs.readFileSync(indexPath, 'utf8');
  if (SEAM_CHECKS_BLOCK.test(text)) fs.writeFileSync(indexPath, text.replace(SEAM_CHECKS_BLOCK, () => block));
}

async function detectTargets(targetDir) {
  const hasClaude = fs.existsSync(path.join(targetDir, '.claude'));
  const hasAgents = fs.existsSync(path.join(targetDir, '.agents'));

  log('🔍 Detecting environment...', COLORS.cyan);
  log(`   .claude/  → ${hasClaude ? 'found' : 'not found'}`, hasClaude ? COLORS.green : COLORS.yellow);
  log(`   .agents/  → ${hasAgents ? 'found' : 'not found'}`, hasAgents ? COLORS.green : COLORS.yellow);

  if (hasClaude && hasAgents) {
    log('✅ Installing for both Claude Code and Codex\n', COLORS.green);
    return { installClaude: true, installCodex: true };
  }
  if (hasClaude) {
    log('✅ Installing for Claude Code\n', COLORS.green);
    return { installClaude: true, installCodex: false };
  }
  if (hasAgents) {
    log('✅ Installing for Codex\n', COLORS.green);
    return { installClaude: false, installCodex: true };
  }

  // Neither detected — ask the user
  log('\nNo .claude/ or .agents/ directory detected in the project.', COLORS.yellow);
  log('Choose what to install:', COLORS.white);
  log('  1) Claude Code only (.claude/)', COLORS.white);
  log('  2) Codex only (.agents/)', COLORS.white);
  log('  3) Both (default)', COLORS.white);
  const answer = (await ask('\nChoice [3]: ')).trim();
  if (answer === '1') return { installClaude: true, installCodex: false };
  if (answer === '2') return { installClaude: false, installCodex: true };
  return { installClaude: true, installCodex: true };
}

async function install() {
  log('\n🚀 AB Method Installation', COLORS.bright + COLORS.cyan);
  log('============================\n', COLORS.cyan);

  const targetDir = process.cwd();
  const packageRoot = __dirname;

  const abMethodSource = path.join(packageRoot, '.ab-method');
  const commandsSource = path.join(packageRoot, '.claude', 'commands');
  const subagentsSource = path.join(packageRoot, '.claude', 'agents');
  const skillsSource = path.join(packageRoot, '.agents', 'skills');

  // Overwrite check
  if (fs.existsSync(path.join(targetDir, '.ab-method'))) {
    log('⚠️  AB Method is already installed in this project.', COLORS.yellow);
    const answer = await ask('Overwrite? (y/N): ');
    if (answer.toLowerCase() !== 'y') {
      log('Installation cancelled.', COLORS.yellow);
      process.exit(0);
    }
  }

  // Detect Claude vs Codex targets
  const { installClaude, installCodex } = await detectTargets(targetDir);

  // Built-in Claude subagents prompt — only if installing for Claude
  let installSubagents = false;
  if (installClaude) {
    log('🤖 Built-in Claude Subagents', COLORS.bright + COLORS.cyan);
    log('============================', COLORS.cyan);
    log('Optional specialized subagents that integrate with the AB Method:', COLORS.white);
    log('  • shadcn-ui-adapter         - UI components', COLORS.white);
    log('  • nextjs-backend-architect  - Next.js backend', COLORS.white);
    log('  • sst-cloud-architect       - Serverless infra', COLORS.white);
    log('  • vitest-component-tester   - Component tests', COLORS.white);
    log('  • playwright-e2e-tester     - E2E tests', COLORS.white);
    log('  • ascii-ui-mockup-generator - UI mockups', COLORS.white);
    log('  • mastra-ai-agent-builder   - AI agent dev', COLORS.white);
    log('  • qa-code-auditor           - Code quality', COLORS.white);
    const ans = await ask('\nInstall these built-in subagents? (Y/n): ');
    installSubagents = ans.toLowerCase() !== 'n';
    log(installSubagents ? '✅ Will install built-in subagents\n' : '⏭️  Skipping built-in subagents\n',
        installSubagents ? COLORS.green : COLORS.yellow);
  }

  try {
    log('📦 Installing AB Method files...', COLORS.blue);

    // 1. .ab-method/ — always installed
    if (fs.existsSync(abMethodSource)) {
      const indexPath = path.join(targetDir, '.ab-method', 'structure', 'index.yaml');
      const seamChecks = readSeamChecks(indexPath);
      copyRecursiveSync(abMethodSource, path.join(targetDir, '.ab-method'));
      restoreSeamChecks(indexPath, seamChecks);
      log('✅ .ab-method/ installed', COLORS.green);
    }

    // 2. docs scaffolding — always created
    ensureDir(path.join(targetDir, 'docs', 'architecture'));
    ensureDir(path.join(targetDir, 'docs', 'tasks'));
    log('✅ docs/architecture/ and docs/tasks/ ready', COLORS.green);

    // 3. Claude Code targets
    if (installClaude) {
      ensureDir(path.join(targetDir, '.claude'));

      // Slash commands
      if (fs.existsSync(commandsSource)) {
        copyRecursiveSync(commandsSource, path.join(targetDir, '.claude', 'commands'));
        log('✅ .claude/commands/ installed (slash commands)', COLORS.green);
      }

      // Skills (real copies — not symlinks — for portability)
      if (fs.existsSync(skillsSource)) {
        copyRecursiveSync(skillsSource, path.join(targetDir, '.claude', 'skills'));
        log('✅ .claude/skills/ installed (skills for Claude)', COLORS.green);
      }

      // Built-in subagents (optional)
      if (installSubagents && fs.existsSync(subagentsSource)) {
        copyRecursiveSync(subagentsSource, path.join(targetDir, '.claude', 'agents'));
        log('✅ .claude/agents/ installed (built-in subagents)', COLORS.green);
      }
    }

    // 4. Codex targets
    if (installCodex) {
      ensureDir(path.join(targetDir, '.agents'));
      if (fs.existsSync(skillsSource)) {
        copyRecursiveSync(skillsSource, path.join(targetDir, '.agents', 'skills'));
        log('✅ .agents/skills/ installed (helper + ab-* workflow skills for Codex)', COLORS.green);
      }

      // AGENTS.md — Codex reads this before any work. Codex has no repo-shared
      // slash commands, so this orients it and points at the ab-* workflow skills.
      const agentsPath = path.join(targetDir, 'AGENTS.md');
      const abSection = [
        '<!-- ab-method:start -->',
        '## AB Method',
        '',
        'This project uses the AB Method. Before running any AB Method workflow,',
        'check `.ab-method/structure/index.yaml` — it defines where each workflow',
        'reads from and writes to. Paths are user-configurable; never hardcode them.',
        '',
        'Workflows are available as skills (prefix `ab-`). Invoke one explicitly',
        'with `/skills` or `$ab-<name>`, or describe your intent and Codex will',
        'match it:',
        '',
        '- `ab-mastermind` — intelligent entry point: routes your intent to the right workflow, helps decide goal vs task vs roadmap, explains the method',
        '- `ab-analyze-project` — full architecture sweep',
        '- `ab-analyze-frontend` / `ab-analyze-backend` — refresh one layer\'s patterns doc',
        '- `ab-create-roadmap` — turn a bigger idea into a dependency-ordered DAG of tasks; plan each via ab-create-task',
        '- `ab-start-roadmap` — execute a planned roadmap in dependency order (independent tasks optionally parallel)',
        '- `ab-create-task` — define a holistic task: deepening scan, placement, seam design, composed missions (roadmap-aware: syncs its roadmap entry)',
        '- `ab-create-task-from-handoff` — resume a handoff spun off mid-grill into a task',
        '- `ab-create-goal` — produce a prompt for an autonomous /goal loop',
        '- `ab-extend-goal` — extend an existing goal',
        '- `ab-resume-task` — continue an existing task, one mission at a time',
        '- `ab-start-task` — run an existing task autonomously to a reviewed PR (subagent per mission or `inline`, commit per green mission)',
        '- `ab-extend-task` — append missions to a task',
        '- `ab-update-architecture` — refresh architecture docs',
        '- `ab-cleanup` — compact docs to budget, split pattern docs, remove task leftovers (also the 4.0 migration)',
        '- `prototype-ui` — explore new UI as disposable HTML variants with a picker, before building',
        '- `adopt-or-build` — before building a large or solved capability, vet open-source libraries (maintained, exact fit) and decide adopt or build',
        '- `review-pr` — final review on an open PR: seams, coding rules and security, three fresh-context reviewers',
        '',
        'Principles: always grill before defining work (`grill-with-docs`); the plan',
        'deepens what the task touches and records where each capability lives',
        '(reuse / extend / extract / adopt / introduce); a new seam is designed and written',
        'to `docs/seams/` before any code; missions are composed slices tagged',
        '`verify: build` or `verify: repro` (bug fix, test first); the protect step',
        'writes the tests through seam interfaces once the code exists; autonomous',
        'runs end in a draft PR reviewed by `review-pr` (seams + coding rules + security);',
        'read `docs/seams/` before placing code; `progress-tracker.md` is the',
        'single source of truth per task. Follow `.ab-method/rules/` (communication, code, docs) in every',
        'workflow. Domain and architecture docs have word budgets: edit them in',
        'place and run `node .ab-method/scripts/check-docs.js` after any doc write.',
        '',
        'Critics bracket every implementation, and all of them stay silent unless',
        'there is a real problem. Before implementing, `critique-plan` stress-tests',
        'the drafted plan against the domain model; for a whole roadmap,',
        '`reconcile-roadmap` checks the finished plans cohere with each other. After',
        'implementing, `review-implementation` runs three critics on the diff',
        '(cleaner-architecture, slop-defender, reusability-inspector), then',
        '`sync-architecture` finds what the change introduced that the docs do not',
        'yet capture. Autonomous runs apply only safe fixes / in-place doc edits',
        'and write the rest to `review.md` next to the tracker.',
        '',
        '`change-map` runs on BOTH sides, as one artifact per task',
        '(`docs/tasks/<slug>/change-map.md`). Before implementing it predicts which',
        'modules the missions will add, change or touch; after the reviewers pass it',
        'derives the same map from the real commit range, and reports the DRIFT —',
        'modules the task reached that nobody planned for, modules the plan named',
        'that it never touched, verdicts heavier than predicted. Rows are modules as',
        '`CONTEXT.md` names them, not directories. The planned map is never edited to',
        'match reality and never back-filled from a diff: being wrong on the page is',
        'what makes the drift measurable. The map reports and routes; it never edits',
        'code or docs.',
        '',
        'Two things a grill must never do silently. When a tangent surfaces that',
        'deserves its own task, capture it with the `handoff` skill under',
        '`docs/handoffs/` instead of derailing — resume it later with',
        '`ab-create-task-from-handoff`. When a question cannot be answered yet',
        '(blocked on a person, a contract, data that does not exist), park it in',
        '`unresolved-questions.md` with an agreed placeholder behind a `TODO(UQ-n)`',
        'seam and mark the missions that build on it `⚠️ UQ-n` — never guess the',
        'answer. Both are rare; guessing is never the alternative.',
        '',
        'A roadmap may be deliberately incomplete: `roadmap.md` can carry',
        '`## Open decisions` (answerable questions that block planning),',
        '`## Not yet specified` (fog you cannot phrase sharply yet) and',
        '`## Out of scope`. Fog graduates into tasks during planning only —',
        '`ab-start-roadmap` reports candidates and never reshapes the map.',
        '',
        'Architecture vocabulary (module, interface, depth, seam, adapter, leverage,',
        'locality, the deletion test) has one source: the `codebase-design` skill.',
        '<!-- ab-method:end -->',
        ''
      ].join('\n');

      if (fs.existsSync(agentsPath)) {
        const existing = fs.readFileSync(agentsPath, 'utf8');
        if (existing.includes('<!-- ab-method:start -->')) {
          log('ℹ️  AGENTS.md already has the AB Method section — skipped', COLORS.yellow);
        } else {
          fs.writeFileSync(agentsPath, existing.replace(/\s*$/, '') + '\n\n' + abSection);
          log('✅ AGENTS.md — AB Method section appended', COLORS.green);
        }
      } else {
        fs.writeFileSync(agentsPath, '# AGENTS.md\n\n' + abSection);
        log('✅ AGENTS.md created', COLORS.green);
      }
    }

    // Summary
    log('\n✨ AB Method installed successfully!', COLORS.bright + COLORS.green);
    log('\nWhat got installed:', COLORS.cyan);
    log('  • .ab-method/                        — workflow definitions', COLORS.white);
    log('  • docs/architecture/, docs/tasks/   — output scaffolding', COLORS.white);
    if (installClaude) {
      log('  • .claude/commands/                  — /create-task, /create-goal, /analyze-project, ...', COLORS.white);
      log('  • .claude/skills/                    — grill-with-docs, tdd, domain-model, ab-* workflows, ...', COLORS.white);
      if (installSubagents) {
        log('  • .claude/agents/                    — built-in subagents', COLORS.white);
      }
    }
    if (installCodex) {
      log('  • .agents/skills/                    — helper + ab-* workflow skills, exposed to Codex', COLORS.white);
      log('  • AGENTS.md                          — orients Codex; lists the ab-* workflow skills', COLORS.white);
    }

    log('\nNext steps:', COLORS.cyan);
    if (installClaude) {
      log('  • Open Claude Code in this project', COLORS.white);
      log('  • Run /analyze-project to generate UBIQ + CONTEXT + arch docs', COLORS.white);
      log('  • Upgrading from 3.x? Run /ab-cleanup once to migrate and compact your docs', COLORS.white);
      log('  • Run /domain-model to sharpen the domain language (optional)', COLORS.white);
      log('  • Run /create-task or /create-goal to start work', COLORS.white);
    }
    if (installCodex) {
      log('  • Open Codex in this project', COLORS.white);
      log('  • Run a workflow with /skills or $ab-analyze-project (Codex has no repo slash commands)', COLORS.white);
      log('  • Or just describe your intent — Codex matches the ab-* skill by its description', COLORS.white);
    }

    log('\nDocs: https://github.com/ayoubben18/ab-method', COLORS.blue);

  } catch (error) {
    log(`\n❌ Installation failed: ${error.message}`, COLORS.red);
    process.exit(1);
  }
}

// CLI entry
const args = process.argv.slice(2);
const command = args[0];

if (!command || command === 'install') {
  install();
} else if (command === 'check-docs') {
  // Prefer the project's own copy so a customised index.yaml and script win.
  const projectScript = path.join(process.cwd(), '.ab-method', 'scripts', 'check-docs.js');
  const script = fs.existsSync(projectScript) ? projectScript : path.join(__dirname, '.ab-method', 'scripts', 'check-docs.js');
  process.exit(require(script).run(args.slice(1)));
} else if (command === '--help' || command === '-h') {
  log('\n📚 AB Method CLI', COLORS.bright + COLORS.cyan);
  log('================\n', COLORS.cyan);
  log('Usage:', COLORS.yellow);
  log('  npx ab-method          Install AB Method in current project');
  log('  npx ab-method install  Install AB Method in current project');
  log('  npx ab-method check-docs  Check domain + architecture docs against their word budgets');
  log('  npx ab-method --help   Show this help message');
  log('\nThe installer detects:');
  log('  • .claude/ → installs commands + skills for Claude Code');
  log('  • .agents/ → installs skills for Codex');
  log('  • neither → asks you which to install');
  log('  • both    → installs both');
  log('\nMore info: https://github.com/ayoubben18/ab-method', COLORS.blue);
} else if (command === '--version' || command === '-v') {
  const packageJson = require('./package.json');
  log(`ab-method v${packageJson.version}`, COLORS.cyan);
} else {
  log(`Unknown command: ${command}`, COLORS.red);
  log('Run "npx ab-method --help" for usage information', COLORS.yellow);
  process.exit(1);
}
