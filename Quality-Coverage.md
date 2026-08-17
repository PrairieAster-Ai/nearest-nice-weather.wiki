<!-- curated by the quality-butler · stamped from code-health/quality-checklist.json · run `npm run quality:checklist` to refresh -->
# Quality Coverage Checklist

What automated-quality capability the [quality-butler](Code-Health-Dashboard) and its skills *offer*, and whether each is actually **turned on in this repo**. The point is to stop audits from forgetting things — a capability that exists but was never enabled is a silent gap. Auto-detected by probing CI workflows, the ESLint config, `package.json`, pre-commit, the code-health history, installed skills, and the published wiki.

> **Status:** <!--ql:summary-->**27 / 27** auto-detected capabilities enabled · **0 gaps** · 0 need a manual/wiki check<!--/ql:summary--> · last checked <!--ql:date-->2026-08-17<!--/ql:date-->

Legend: ✅ enabled · ⚠️ partial · ❌ available but not enabled (a gap) · ➖ not applicable · 🔍 needs a manual check

## Coverage matrix

<!--ql:matrix-->
| Capability | Status | Notes |
|---|:--:|---|
| **🛡️ Build & test gates (CI)** | | |
| Lint | ✅ | `eslint --max-warnings 0` |
| Type-check | ✅ | `tsc --noEmit` |
| Unit tests | ✅ | vitest |
| Build validation | ✅ | vite build |
| Coverage threshold gate | ✅ | fail CI below a coverage floor |
| **🔒 Security** | | |
| Secret scanning | ✅ | TruffleHog (CI) / gitleaks (pre-commit) |
| Dependency audit (SCA) | ✅ | `npm audit` in CI + code-health trend |
| SAST (CodeQL) | ✅ | GitHub CodeQL |
| /security-audit per-PR (semgrep + osv) | ✅ | differential SAST/SCA + LLM verify on the diff |
| **📊 Code-health metrics** | | |
| Maintainability Index | ✅ |  |
| Cyclomatic complexity | ✅ |  |
| Hotspots (churn × complexity) | ✅ |  |
| Coupling / instability | ✅ |  |
| Change coupling | ✅ |  |
| Duplication | ✅ |  |
| CodeHealth roll-up + dashboard | ✅ |  |
| **⛓️ Enforcement gates (measured → enforced)** | | |
| Circular-imports gate | ✅ | madge `--circular` as a CI gate |
| Cognitive-complexity gate | ✅ | eslint-plugin-sonarjs `cognitive-complexity` (ratchet) |
| Cyclomatic-complexity rule | ✅ | eslint `complexity` rule (ratchet) |
| Doc-coverage gate | ✅ | `check-doc-coverage --gate` in CI |
| **📚 Documentation** | | |
| TSDoc coverage measured | ✅ | /code-readability |
| API reference published | ✅ | Reference-Home/Components/Hooks/Lib/Types |
| Page-Anatomy (screen flows) | ✅ | Mermaid sequence diagrams |
| Team pages (onboarding) | ✅ | Getting-Started + Skill-Inventory |
| DB schema page | ➖ | N/A — no Drizzle ORM |
| **🤖 Butler automation** | | |
| Weekly sweep | ✅ | scheduled CodeHealth + review |
| Per-PR review | ✅ | differential review on PRs |
| Shared wiki-publish substrate | ✅ | stamp + push |
<!--/ql:matrix-->

## Open gaps

Currently open: <!--ql:gaps-->none<!--/ql:gaps--> — **all four gaps the first audit missed are now closed.**

The pattern was always the same: a signal quality-butler already **measured** but did not yet **enforce** as a merge-blocking gate. Each was closed as a **ratchet** — set at the current level so nothing broke, with new code above the line failing CI from now on:

| Gap (closed) | How it's now enforced |
|---|---|
| **Circular-imports gate** | `npm run lint:circular` (madge) in CI — fails on any new cycle (0 today). |
| **Cognitive-complexity gate** | `eslint-plugin-sonarjs` `cognitive-complexity` ratcheted at the current max (22). |
| **Cyclomatic-complexity rule** | ESLint `complexity` ratcheted at the current max (17). |
| **Doc-coverage gate** | Reached **100%** TSDoc on exported declarations, then gated with `docs:gate` in CI. |

> ⬇️ **Tighten over time.** `useMapPopupNavigation` (the original cyclomatic-18 / cognitive-30 outlier) has been refactored, so the ratchets were lowered to the new ceilings — cyclomatic **17** (`usePOILocations`), cognitive **22** (`mapPopup`). The ratchet only ever moves down; refactor the next outlier to tighten again.

## How this stays current

`npm run quality:checklist` runs `quality-checklist.mjs`, which re-probes the repo, writes `code-health/quality-checklist.json`, and stamps the `<!--ql:*-->` markers on this page (via the shared `/wiki-publish` stamper). The **quality-butler** runs it in its weekly document step, so this page never drifts from reality. Capabilities are the menu offered by `/code-health`, `/code-readability`, `/security-audit`, `/code-quality`, `/wiki-publish`, and the quality-butler agent.

See also: [Code Health Dashboard](Code-Health-Dashboard) · [Getting-Started](Getting-Started) · [For-Hiring-Managers](For-Hiring-Managers)
