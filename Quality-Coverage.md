<!-- curated by the quality-steward · stamped from code-health/quality-checklist.json · run `npm run quality:checklist` to refresh -->
# Quality Coverage Checklist

What automated-quality capability the [quality-steward](Code-Health-Dashboard) and its skills *offer*, and whether each is actually **turned on in this repo**. The point is to stop audits from forgetting things — a capability that exists but was never enabled is a silent gap. Auto-detected by probing CI workflows, the ESLint config, `package.json`, pre-commit, the code-health history, installed skills, and the published wiki.

> **Status:** <!--ql:summary-->**23 / 27** auto-detected capabilities enabled · **4 gaps** · 0 need a manual/wiki check<!--/ql:summary--> · last checked <!--ql:date-->2026-06-30<!--/ql:date-->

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
| Circular-imports gate | ❌ | madge — measured by code-health; not yet a CI gate |
| Cognitive-complexity gate | ❌ | sonarjs/cognitive-complexity ≤ 15 |
| Cyclomatic-complexity rule | ❌ | eslint `complexity` rule |
| Doc-coverage gate | ❌ | `check-doc-coverage --gate` in CI |
| **📚 Documentation** | | |
| TSDoc coverage measured | ✅ | /code-readability |
| API reference published | ✅ | Reference-Home/Components/Hooks/Lib/Types |
| Page-Anatomy (screen flows) | ✅ | Mermaid sequence diagrams |
| Team pages (onboarding) | ✅ | Getting-Started + Skill-Inventory |
| DB schema page | ➖ | N/A — no Drizzle ORM |
| **🤖 Steward automation** | | |
| Weekly sweep | ✅ | scheduled CodeHealth + review |
| Per-PR review | ✅ | differential review on PRs |
| Shared wiki-publish substrate | ✅ | stamp + push |
<!--/ql:matrix-->

## Open gaps — and how to close them

Currently open: <!--ql:gaps-->`Circular-imports gate` · `Cognitive-complexity gate` · `Cyclomatic-complexity rule` · `Doc-coverage gate`<!--/ql:gaps-->

These are all the same shape: a signal the steward already **measures** but does not yet **enforce** as a merge-blocking gate. Closing each turns a trend into a guardrail.

| Gap | Why it's worth closing | How |
|---|---|---|
| **Circular-imports gate** | A new cycle is cheap to introduce and expensive to untangle; `madge` already finds them. | Add `npx madge --circular apps/web/src` as a CI step (fails on any cycle). |
| **Cognitive-complexity gate** | Catches hard-to-read functions before they land, not after. | Add `eslint-plugin-sonarjs` with `sonarjs/cognitive-complexity: [error, 15]`. |
| **Cyclomatic-complexity rule** | The MI trend flags complexity after the fact; an ESLint rule blocks it at the PR. | Enable ESLint `complexity: [error, <n>]`. Set `<n>` at the current max (a **ratchet**) so nothing breaks today, then tighten. |
| **Doc-coverage gate** | Doc coverage (96.5%) can silently regress without a gate. | Add `check-doc-coverage --gate` to CI at the current % as the floor. |

> ⚠️ **Ratchet, don't break.** NNW has functions at cyclomatic 18 and 4 over 15 today, so these gates must be introduced at *current* levels (or with a short allowlist) and tightened over time — turning them on at an aspirational threshold would fail CI on existing code.

## How this stays current

`npm run quality:checklist` runs `quality-checklist.mjs`, which re-probes the repo, writes `code-health/quality-checklist.json`, and stamps the `<!--ql:*-->` markers on this page (via the shared `/wiki-publish` stamper). The **quality-steward** runs it in its weekly document step, so this page never drifts from reality. Capabilities are the menu offered by `/code-health`, `/code-readability`, `/security-audit`, `/code-quality`, `/wiki-publish`, and the steward agent.

See also: [Code Health Dashboard](Code-Health-Dashboard) · [Getting-Started](Getting-Started) · [For-Hiring-Managers](For-Hiring-Managers)
