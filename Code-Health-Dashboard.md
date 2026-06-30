<!-- curated by the quality-steward · readings as of 2026-06-29 (one-time, measured on main) · definitions in the Glossary at the bottom -->
# Code Health Dashboard

How easy this codebase is to **read, understand, and modify** — for humans and AI. Highest-level score first, then metrics grouped by the **business outcome** they drive, then detailed views. Every view ends with **what to improve and the ROI**. Definitions live in the [Glossary](#glossary--methodology).

> **Honest scope note.** This is a **one-time reading** taken on 2026-06-29, not yet a weekly automated trend. Every number below is measured from the current `main` with the commands in [Reproduce](#reproduce-these-readings). Where this repo isn't instrumented as deeply as a fully-tooled project (per-file Maintainability Index, cognitive-complexity gates, automated hotspot/coupling reports), it's marked **not yet instrumented** rather than estimated. Standing those up is the steward's top roadmap item ([below](#improve--roi-the-instrumentation-gap)).

## 🩺 CodeHealth — <!--ch:badge-->A · 96 / 100<!--/ch:badge-->

A roll-up over the dimensions this repo currently measures. Each is normalized 0–100 against documented anchors, then weighted ([method](#codehealth-score)).

<!--ch:chart-->
```text
                        weight  score (0–100)
Documentation      20%   ████████████████████  100   ~100% of exported symbols
Test safety        25%   ███████████████████░   95   82.6% coverage, 915 tests
Security (deps)    15%   ████████████████████  100   0 advisories
Structure          15%   ████████████████████  100   0 circular imports
Type & size        15%   █████████████████░░░   84   21 `any` · 2 files >500 LOC
Duplication        10%   ████████████████████  100   1.15%
                        ────────────────────
CodeHealth              ███████████████████░   96   grade A
```
<!--/ch:chart-->

*Plus three pass/fail CI **gates** that never regress: lint · type-check · tests. Grade bands: **A** ≥ 90 · **B** 80–89 · **C** 70–79 · **D** 60–69 · **F** < 60.*

**Improve & ROI** — the two dimensions below 100:

1. **Type & size (84)** → trim the 2 files over 500 LOC and the 21 `any` annotations (details [below](#-higher-throughput)). *ROI: low–medium* — both are healthy-but-watch, not problems.
2. **Test safety (95)** → coverage is strong; the remaining gap is `App.tsx` and a few side-effect modules better suited to E2E. *ROI: low* — diminishing returns past 82.6%.

The other four dimensions are at 100.

---

## ⭐ Quality-Steward impact (this cycle)

What the `/quality-steward` + sibling skills (`/code-quality`, `/code-readability`, `/security-audit`) changed in the June 2026 cycle — the before/after this dashboard exists to make visible:

| Dimension | Before | After | Δ |
|---|---|---|---|
| **Test coverage** (statements) | 36.4% | **82.6%** | **+46.2 pts** |
| **Unit tests** | 731 | **915** | +184 |
| **Dependency vulnerabilities** | 3 npm advisories (17 Dependabot alerts) | **0** | cleared |
| **Doc coverage** (exported surface) | components 32% · services 40% | **~100%** | + published [API Reference](Reference-Lib) |
| **Duplication** | 2.95% | **1.15%** | −1.8 pts |
| **Dead code** | 3 unused modules | **removed** | −≈750 LOC + an unused dep tree |
| **Dependency currency** | TS 5 · MUI 7 · jsdom 26 | **TS 6 · MUI 9 · jsdom 29** | majors migrated |

**How**: differential security triage (17 Dependabot alerts → 0), two test-coverage passes, a documentation pass to ~100% TSDoc + wiki-published API reference, dead-code removal (`EnhancedLocationManager`, the unused `vite-plugin-vercel-api` dep, the unwired `contextualWeatherIntelligence` engine), and major-version dependency migrations — each shipped as a reviewed PR with green CI. The honest caveat: **ESLint was deliberately held at v9** (no `eslint-plugin-react` release supports v10 yet) and **vite 8 was deferred** (needs a Node upgrade + Rolldown migration).

---

## At a glance — metrics by business outcome

Each metric sits under the outcome it drives. ✅ good · ⚠️ watch · ❌ act. Readings cover `apps/web/src` (<!--ch:files-->56<!--/ch:files--> source files · <!--ch:loc-->10.1k<!--/ch:loc--> LOC · 43 test files).

### 🛡️ Lower risk from change
*Regressions are caught before production, and a clean dependency graph keeps each change local — small blast radius, fewer incidents.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Tests / lint / type errors | **915 / 0 / 0** | pass / 0 / 0 | ✅ |
| Test coverage (statements) | **82.6%** (br 78.1% · fn 85.9%) | > 70% | ✅ |
| Circular imports | **0** (`madge`, 103 files) | 0 | ✅ |
| Dependency vulns (SCA) | **0 critical · 0 high · 0 moderate · 0 low** | 0 high | ✅ |
| Secrets (gitleaks, pre-commit) | **0** | 0 | ✅ |
| Cyclomatic-complexity gate | not yet instrumented | gate @ 15 | ⚠️ |

**Improve & ROI**

1. **Instrument cyclomatic + cognitive complexity** as CI gates — the one risk signal not yet measured. ~½ day. *ROI: medium* — turns a blind spot into an enforced gate.

### 🚀 Higher throughput
*Less time understanding before changing, less rework — features ship faster.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Code duplication | <!--ch:dup-->1.15<!--/ch:dup-->% (5 clones, 121 lines) | < 2% | ✅ |
| Files > 500 LOC | **2 / 56** | 0 | ⚠️ |
| `any` types | <!--ch:any-->21<!--/ch:any--> | < 20 | ⚠️ |
| Maintainability Index | not yet instrumented | ≥ 20 green | ⚠️ |

**Improve & ROI**

1. **Split the 2 files over 500 LOC** — [`MapContainer.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/MapContainer.tsx) (553) and [`weatherFilteringUtils.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/weatherFilteringUtils.ts) (536). Both crossed 500 partly from the new TSDoc; extract sub-modules. ~1 day. *ROI: medium* — `MapContainer` is also the top churn hotspot.
2. **Retire the 21 `any` annotations** incrementally toward typed contracts. *ROI: low* — spread across edges; do it as files are touched.

### 🧑‍💻 Lower onboarding & key-person risk
*A new hire — or an AI agent — is productive in days, self-serving from docs that can't rot.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Doc coverage (exported decls) | **~100%** across components/hooks/services/utils/types/config | 100% | ✅ |
| Published API reference | [Reference-Components](Reference-Components) · [Hooks](Reference-Hooks) · [Lib](Reference-Lib) · [Types](Reference-Types) | present | ✅ |
| Architecture docs | [Architecture Overview](Architecture-Overview) · [Frontend Architecture](Frontend-Architecture) | present | ✅ |
| Local setup | `npm start` (one command) | < 5 | ✅ |

**Improve & ROI**

1. **CI-gate doc coverage** so it can't rot — currently a one-time reading, not enforced. ~1 hr. *ROI: medium* — locks in the gain from this cycle's documentation pass.

---

## Detailed views

### Largest files (size risk)

| LOC | File | note |
|--:|---|---|
| 553 | [`components/MapContainer.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/MapContainer.tsx) | Leaflet map + markers + popup nav — top hotspot |
| 536 | [`utils/weatherFilteringUtils.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/weatherFilteringUtils.ts) | weather-preference filtering |
| 470 | [`services/UserLocationEstimator.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/services/UserLocationEstimator.ts) | multi-source location estimation |
| 450 | [`App.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/App.tsx) | top-level orchestrator (E2E-covered) |

### Hotspots — churn × size *(proxy)*

Files most frequently changed (365-day git churn) — most likely to harbor bugs, most expensive to touch. A full churn × *complexity* score awaits complexity instrumentation; churn × size is the proxy.

| Revisions (365d) | LOC | File |
|--:|--:|---|
| 13 | 553 | [`MapContainer.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/MapContainer.tsx) |
| 12 | 377 | [`hooks/usePOINavigation.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/hooks/usePOINavigation.ts) |
| 10 | — | [`services/weatherApi.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/services/weatherApi.ts) |
| 10 | — | [`components/FabFilterSystem.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/FabFilterSystem.tsx) |

**Improve & ROI**: `MapContainer.tsx` is the top hotspot *and* the largest file — splitting it is the single highest-leverage maintainability action. *ROI: medium.*

### Security & dependencies

| Check | Tool | Result |
|---|---|---|
| Dependency vulns (SCA) | `npm audit` | ✅ **0** across all severities |
| Secrets | `gitleaks` (pre-commit) | ✅ **0** |
| Code vulns (SAST) | `/security-audit` (semgrep + LLM verify) | ✅ no actionable findings (log-spoofing pattern suppressed) |
| Differential PR review | `/security-audit` | ✅ ran on this cycle's PRs |

The 3 dev-only advisories that existed at the start of the cycle were eliminated by removing the unused `vite-plugin-vercel-api` dependency — `npm audit` is now **0**.

---

## Improve & ROI — the instrumentation gap

This dashboard is a strong **one-time** reading; the highest-value next step is making it a **trend**:

1. **Add complexity gates** (cyclomatic + cognitive ≤ 15) and a **Maintainability Index** report — the two dimensions currently "not yet instrumented." *ROI: high* — they're the missing risk signals.
2. **CI-gate doc coverage** so the ~100% from this cycle can't silently rot. *ROI: medium.*
3. **Schedule the steward weekly** so these numbers become a committed trend (like a fully-tooled repo), not a snapshot. *ROI: high* — turns a point reading into early warning.

---

## Glossary & methodology

### CodeHealth score
A 0–100 roll-up over the dimensions this repo currently measures, each normalized against documented anchors (good → 100, poor → 0), then weighted. **Adapted** to available signals — a fully-tooled version (e.g. the WSL Code Health Dashboard) weights a per-file Maintainability Index and a worst-file "resilience" KPI, which this repo doesn't yet compute; those are replaced here by directly-measured **test safety** and **structure (cycles)** until MI is instrumented.

| Dimension | Weight | Anchors |
|---|--:|---|
| Documentation | 20% | doc coverage % (100% → 100, 50% → 0) |
| Test safety | 25% | statement coverage (85% → 100, 35% → 0) |
| Security (deps) | 15% | npm-audit advisories (100 − 25·critical − 10·high − 1·moderate − 0.25·low) |
| Structure | 15% | circular imports (−25 each; 0 → 100) |
| Type & size | 15% | `any` count + files > 500 LOC |
| Duplication | 10% | % duplicated lines (< 2% → 100, 8% → 0) |

### Metric definitions
- **Test coverage** — statement/branch/function % from `vitest` v8 (`vitest run --coverage`), measured on `main`.
- **Circular imports** — `madge --circular` over the TS/TSX graph; **0** = no dependency cycles.
- **Duplication** — `jscpd` exact clones ≥ 8 lines.
- **`any` types** — explicit `: any` / `as any` annotations (excludes tests).
- **Doc coverage** — share of exported symbols with a preceding TSDoc block; measured by the `/code-readability` skill across components, hooks, services, utils, types, config.
- **Dependency vulns** — `npm audit` advisories by severity (production + dev).
- **Hotspots** — git revision count over 365 days (proxy for churn); a full churn × complexity score awaits complexity instrumentation.
- **Maintainability Index / Cognitive Complexity** — *not yet instrumented* in this repo (roadmap item).

### Producers
Fed by three sibling skills: **`/code-readability`** (doc coverage + this dashboard), **`/code-quality`** (coverage + the Improve & ROI lists), **`/security-audit`** (SAST · secrets · SCA, differential per-PR). One surface, three producers.

### Reproduce these readings
```bash
# coverage
cd apps/web && npx vitest run --coverage
# duplication
npx jscpd apps/web/src --min-lines 8 --ignore "**/__tests__/**,**/*.test.*"
# circular imports
npx madge --circular --extensions ts,tsx apps/web/src
# dependency vulns
npm audit
# any count
grep -rnoE ":\s*any\b|as any\b" apps/web/src --include="*.ts" --include="*.tsx" | grep -v __tests__ | wc -l
# files > 500 LOC
find apps/web/src -name "*.ts*" ! -path "*__tests__*" ! -name "*.test.*" -exec wc -l {} + | awk '$1>500'
# lint / type-check / tests
npm run lint:web && npm run type-check && (cd apps/web && npx vitest run)
```

### Sources
[Microsoft — Maintainability Index](https://learn.microsoft.com/en-us/visualstudio/code-quality/code-metrics-maintainability-index-range-and-meaning) · [SonarSource — Cognitive Complexity](https://www.sonarsource.com/resources/cognitive-complexity/) · [CodeScene — behavioral code analysis](https://codescene.com/product/behavioral-code-analysis) · [jscpd](https://github.com/kucherenko/jscpd) · [madge](https://github.com/pahen/madge)

See also: [Project Status Dashboard](Project-Status-Dashboard) · [For Hiring Managers](For-Hiring-Managers) · [Reference-Lib](Reference-Lib)
