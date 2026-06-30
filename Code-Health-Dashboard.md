<!-- curated by the code-health skill · stamped from code-health/codehealth-stamp.json · definitions in the Glossary -->
# Code Health Dashboard

How easy this codebase is to **read, understand, and modify** — for humans and AI. Highest-level score first, then metrics grouped by the **business outcome** they drive, then detailed views. Every view ends with **what to improve and the ROI**. Definitions live in the [Glossary](#glossary--methodology).

> **Now fully instrumented.** Every number is computed by the `code-health` skill's scripts (Maintainability Index, cyclomatic complexity, churn×complexity hotspots, coupling/instability, change-coupling, duplication, circular imports) and stamped into this page from `code-health/codehealth-stamp.json`. Run `npm run codehealth:report` to refresh. The `<!--ch:*-->` markers below are filled by `stamp-codehealth.mjs`, so the prose can't drift from the numbers.

## 🩺 CodeHealth — <!--ch:badge-->B · 89.8 / 100<!--/ch:badge-->

A weighted roll-up over six dimensions, each normalized 0–100 against documented anchors ([method](#codehealth-score)).

<!--ch:chart-->
```text
                            weight  score (0–100)
Documentation         20%   ███████████████████░    93
Maintainability       25%   ███████████████████░  94.4   57🟢 / 2🟡
Structure             20%   ████████████████████   100
Resilience (worst)    10%   ████████████░░░░░░░░  58.5   worst file MI 16.7
Type & size           15%   ████████████████░░░░  78.2
Security (deps)       10%   ████████████████████   100   no advisories
                            ────────────────────
CodeHealth                  ██████████████████░░  89.8   grade B
```
<!--/ch:chart-->

*Plus three pass/fail CI **gates** that never regress: lint · type-check · tests. Grade bands: **A** ≥ 90 · **B** 80–89 · **C** 70–79 · **D** 60–69 · **F** < 60.*

**Improve & ROI** — the dimensions below 90, ranked by leverage:

1. **Resilience (58.5)** → `weatherFilteringUtils.ts` was split into types + geo + filtering and is now **green (MI 20.8)**. The sole remaining yellow file is [`components/MapContainer.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/MapContainer.tsx) (MI 16.7, cc 74) — its complexity lives in the Leaflet effects (`showEndOfResultsNotification` was already extracted). Greening it means lifting those effects into hooks (`useMapMarkers` / `useMapNavigation`), a **visually-validated** UI refactor. *ROI: medium* — it's the only thing standing between B and A.
2. **Type & size (78)** → <!--ch:fn_over15-->4<!--/ch:fn_over15--> functions over cyclomatic 15, **1** file > 500 LOC, 8 `any` — all in MapContainer. *ROI: medium* (same target as above).
3. **Documentation (93)** → a few exported symbols still lack adjacent TSDoc (96.5%). *ROI: low* — CI-gate it (`check-doc-coverage --gate`) so it can't slip.

Structure (100) and Security (100) are maxed; Maintainability (94.4) is healthy.

---

## ⭐ Quality-Steward impact (this cycle)

What the `/quality-steward` + sibling skills changed in the June 2026 cycle:

| Dimension | Before | After | Δ |
|---|---|---|---|
| **Test coverage** (statements) | 36.4% | **82.6%** | **+46.2 pts** |
| **Unit tests** | 731 | **915** | +184 |
| **Dependency vulnerabilities** | 3 npm advisories (17 Dependabot alerts) | **0** | cleared |
| **Doc coverage** (exported surface) | components 32% · services 40% | **96.5%** | + published [API Reference](Reference-Lib) |
| **Duplication** | 2.95% | **<!--ch:dup-->1.16<!--/ch:dup-->%** | −1.8 pts |
| **Dead code** | 3 unused modules | **removed** | −≈750 LOC + an unused dep tree |
| **Dependency currency** | TS 5 · MUI 7 · jsdom 26 | **TS 6 · MUI 9 · jsdom 29** | majors migrated |
| **Instrumentation** | none | **MI · complexity · hotspots · coupling · roll-up** | this dashboard |
| **Worst-file refactor** | `weatherFilteringUtils` MI 14.9 (yellow) | **MI 20.8 (green)** | CodeHealth 86.6 → **89.8** |

This dashboard is itself the latest steward output: the `code-health` skill that produces it was built this cycle, then immediately used to find and fix the worst file.

---

## At a glance — metrics by business outcome

✅ good · ⚠️ watch · ❌ act. Readings cover `apps/web/src` (<!--ch:files-->59<!--/ch:files--> source files · <!--ch:loc-->10.2k<!--/ch:loc--> LOC · 43 test files).

### 🛡️ Lower risk from change
*Regressions caught before production; a clean dependency graph keeps each change local — small blast radius, fewer incidents.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Tests / lint / type errors | **915 / 0 / 0** | pass / 0 / 0 | ✅ |
| Test coverage (statements) | **82.6%** (br 78.1% · fn 85.9%) | > 70% | ✅ |
| Circular imports | **0** (`madge`) | 0 | ✅ |
| Dependency vulns (SCA) | **0** all severities | 0 high | ✅ |
| Functions over cyclomatic 15 | <!--ch:fn_over15-->4<!--/ch:fn_over15--> / <!--ch:fn_count-->200<!--/ch:fn_count--> | 0 | ⚠️ |
| Hotspots (churn × complexity) | <!--ch:hotspots-->14<!--/ch:hotspots--> · worst `<!--ch:top_hotspot-->MapContainer.tsx<!--/ch:top_hotspot-->` | shrink | ⚠️ |

### 🚀 Higher throughput
*Less time understanding before changing, less rework — features ship faster.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Maintainability Index | mean <!--ch:mi_mean-->38<!--/ch:mi_mean--> · **<!--ch:green-->57<!--/ch:green-->🟢 / <!--ch:yellow-->2<!--/ch:yellow-->🟡 / <!--ch:red-->0<!--/ch:red-->🔴** | ≥ 20 green | ✅ |
| Cyclomatic complexity — mean / max | <!--ch:cc_mean-->4.4<!--/ch:cc_mean--> / <!--ch:cc_max-->18<!--/ch:cc_max--> | mean < 5 · max < 15 | ⚠️ |
| Code duplication | <!--ch:dup-->1.16<!--/ch:dup-->% | < 2% | ✅ |
| Coupling — max fan-out | <!--ch:fanout-->13<!--/ch:fanout--> (`App.tsx`, the composition root) | well-layered | ✅ |
| Change coupling | <!--ch:pairs-->14<!--/ch:pairs--> pairs · <!--ch:cross_layer-->0<!--/ch:cross_layer--> cross-layer | low cross-layer | ✅ |
| Files > 500 LOC | **2 / 56** | 0 | ⚠️ |
| `any` types | **8** | < 20 | ✅ |

### 🧑‍💻 Lower onboarding & key-person risk
*A new hire — or an AI agent — is productive in days, self-serving from docs that can't rot.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Doc coverage (exported decls) | **96.5%** | 100% | ⚠️ |
| Published API reference | [Components](Reference-Components) · [Hooks](Reference-Hooks) · [Lib](Reference-Lib) · [Types](Reference-Types) | present | ✅ |
| Local setup | `npm start` (one command) | < 5 | ✅ |

---

## Detailed views

### Maintainability Index — distribution

<!--ch:pie-->
```mermaid
%%{init: {"theme": "base", "themeVariables": {"pie1": "#2e7d32", "pie2": "#f9a825", "pie3": "#c62828"}}}%%
pie showData title Maintainability Index bands (59 files)
  "Green (>=20)" : 57
  "Yellow (10-19)" : 2
```
<!--/ch:pie-->

**57 of 59 files are MI-green** (≥ 20). The two remaining yellow files:

| MI | File | note |
|--:|---|---|
| 16.7 | [`components/MapContainer.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/MapContainer.tsx) | cc 74 — Leaflet effects; the sole yellow component & top hotspot |
| 18.4 | [`utils/poiNavigationUtils.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/poiNavigationUtils.ts) | cc 30 |

*`weatherFilteringUtils.ts` was MI 14.9 last cycle; splitting it into [`weatherFilteringTypes`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/weatherFilteringTypes.ts) + [`geoUtils`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/geoUtils.ts) + the filter logic took it to MI 20.8 (green).*

### Hotspots — churn × complexity

Files **both** frequently changed and complex — most likely to harbor bugs, most expensive to touch. Score = revisions (365-day churn) × cyclomatic.

<!--ch:hotspot_table-->
| Score | Revisions | Cyclomatic | File |
|--:|--:|--:|---|
| 962 | 13 | 74 | [`apps/web/src/components/MapContainer.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/MapContainer.tsx) |
| 840 | 60 | 14 | [`apps/web/src/App.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/App.tsx) |
| 300 | 12 | 25 | [`apps/web/src/hooks/usePOINavigation.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/hooks/usePOINavigation.ts) |
| 272 | 8 | 34 | [`apps/web/src/components/ads/AdManager.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/ads/AdManager.tsx) |
| 210 | 5 | 42 | [`apps/web/src/services/UserLocationEstimator.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/services/UserLocationEstimator.ts) |
<!--/ch:hotspot_table-->

### Coupling & change coupling

- **Max fan-out <!--ch:fanout-->13<!--/ch:fanout-->** is `App.tsx`, the composition root (expected). Mean instability 30%; no module imports >10 of ours except the root.
- **<!--ch:pairs-->14<!--/ch:pairs--> change-coupled pairs, <!--ch:cross_layer-->0<!--/ch:cross_layer--> cross-layer** — files that move together are within-feature cohesion, not a cross-boundary smell.
- **0 circular imports** (`madge`, CI-gateable).

### Security & dependencies

| Check | Tool | Result |
|---|---|---|
| Dependency vulns (SCA) | `npm audit` | ✅ **0** all severities |
| Secrets | `gitleaks` (pre-commit) | ✅ **0** |
| Code vulns (SAST) | `/security-audit` | ✅ no actionable findings |

---

## Glossary & methodology

### CodeHealth score
A 0–100 roll-up over six dimensions, each normalized against documented anchors (good → 100, poor → 0) then weighted. Produced by the `code-health` skill (`scripts/codehealth-report.mjs`), which runs **last** after the trend producers.

| Dimension | Weight | Anchors |
|---|--:|---|
| Documentation | 20% | doc coverage % (100% → 100, 50% → 0) |
| Maintainability | 25% | MI health proportion = (green + ½·yellow) / files (100% → 100, 70% → 0) |
| Structure | 20% | `100 − 25·cycles − 5·cross-layer pairs` |
| Resilience (worst file) | 10% | lowest single-file MI (25 → 100, 5 → 0) |
| Type & size safety | 15% | `any` count + files > 500 LOC |
| Security (deps) | 10% | `100 − 25·critical − 10·high − 1·moderate − 0.25·low` |

**Why MI health-proportion, not the MI mean?** Complexity follows a power law (most files trivial), so the mean is always low and hides the few bad files. Maintainability = "share of code in good shape"; **Resilience** = "how bad is the worst file" — together they capture the body and the tail. (See `references/methodology.md` in the skill.)

### Metric definitions
- **Maintainability Index** — `MAX(0, (171 − 5.2·ln(HalsteadVolume) − 0.23·Cyclomatic − 16.2·ln(SLOC)) · 100/171)` from the TS compiler API. Bands: ≥20 green · 10–19 yellow · <10 red.
- **Cyclomatic complexity** — independent paths per function (decision points + 1), from the AST.
- **Hotspots** — `revisions(365d) × cyclomatic`; the count is the churn-AND-complexity quadrant.
- **Coupling / instability** — `dependency-cruiser`: `I = Ce/(Ce+Ca)` (0 stable → 1 volatile).
- **Change coupling** — files edited in the same commits; degree = co-changes / min(revisions).
- **Duplication** — `jscpd` clones ≥ 8 lines. **Circular imports** — `madge --circular`.

### Reproduce these readings
```bash
npm run codehealth:report     # all producers + the roll-up + stamp facts
npm run mi:report             # Maintainability Index distribution
npm run hotspot:report        # churn × complexity
npm run coupling:report       # fan-out / instability
npm run complexity:report     # cyclomatic per function
npm run duplication:report    # jscpd
# config: code-health.config.json · skill: ~/.claude/skills/code-health
```

### Producers
One surface, four producers: **`code-health`** (this dashboard + structural metrics + roll-up), **`code-readability`** (docs/wiki), **`code-quality`** (coverage/lint/sprint), **`security-audit`** (SAST·secrets·SCA). The `quality-steward` agent orchestrates them.

See also: [Project Status Dashboard](Project-Status-Dashboard) · [For Hiring Managers](For-Hiring-Managers) · [Reference-Lib](Reference-Lib)
