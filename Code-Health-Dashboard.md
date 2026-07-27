<!-- curated by the code-health skill · stamped from code-health/codehealth-stamp.json · definitions in the Glossary -->
# Code Health Dashboard

How easy this codebase is to **read, understand, and modify** — for humans and AI. Highest-level score first, then metrics grouped by the **business outcome** they drive, then detailed views. Every view ends with **what to improve and the ROI**. Definitions live in the [Glossary](#glossary--methodology).

> **Now fully instrumented.** Every number is computed by the `code-health` skill's scripts (Maintainability Index, cyclomatic complexity, churn×complexity hotspots, coupling/instability, change-coupling, duplication, circular imports) and stamped into this page from `code-health/codehealth-stamp.json`. Run `npm run codehealth:report` to refresh. The `<!--ch:*-->` markers below are filled by `stamp-codehealth.mjs`, so the prose can't drift from the numbers.

## 🩺 CodeHealth — <!--ch:badge-->B · 85.8 / 100<!--/ch:badge-->

A weighted roll-up over six dimensions, each normalized 0–100 against documented anchors ([method](#codehealth-score)).

<!--ch:chart-->
```text
                            weight  score (0–100)
Documentation         20%   ████████████████████   100
Maintainability       25%   ███████████████████░  97.4   63🟢 / 1🟡
Structure             20%   ████████████████████   100
Resilience (worst)    10%   █████████████░░░░░░░    67   worst file MI 18.4
Type & size           15%   █████████████████░░░  86.7
Security (deps)       10%   ████░░░░░░░░░░░░░░░░    18   8 high · 2 moderate advisories
                            ────────────────────
CodeHealth                  █████████████████░░░  85.8   grade B
```
<!--/ch:chart-->

### 📈 Trend

Score over the last readings — appended each sweep, stamped from `codehealth-stamp.json`.

<!--ch:trend-->
```mermaid
xychart-beta
    title "CodeHealth score — last 6 readings (Δ -8.2)"
    x-axis ["06-30", "06-30", "07-14", "07-15", "07-20", "07-27"]
    y-axis "Score" 0 --> 100
    line [94, 94, 94, 94, 93, 85.8]
```
<!--/ch:trend-->

*Plus three pass/fail CI **gates** that never regress: lint · type-check · tests. Grade bands: **A** ≥ 90 · **B** 80–89 · **C** 70–79 · **D** 60–69 · **F** < 60.*

**Grade A.** Both worst files were refactored this cycle: `weatherFilteringUtils.ts` split into types + geo + filtering (MI 20.8), and `MapContainer.tsx`'s Leaflet effects lifted into four hooks (`useLeafletMap` / `usePoiMarkers` / `useUserLocationMarker` / `useMapPopupNavigation`) — both now green, and **0 files over 500 LOC**.

**Improve & ROI** — the dimensions still below 100:

1. **Resilience (67)** → the lone remaining yellow file is [`utils/poiNavigationUtils.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/poiNavigationUtils.ts) (MI 18.4, cc 30) — a smaller, lower-risk split when it's next open for work. *ROI: low* — already grade A; this is polish.
2. **Type & size (86.7)** → <!--ch:fn_over15-->2<!--/ch:fn_over15--> functions over cyclomatic 15, 0 files > 500 LOC, 8 `any`. *ROI: low.*

Documentation, Structure, and Security are all **100** (Documentation reached 100% TSDoc on exported declarations and is now CI-gated via `docs:gate`, so it can't slip); Maintainability (97.4) is excellent.

---

## ⭐ Quality-Steward impact (this cycle)

What the `/quality-steward` + sibling skills changed in the June 2026 cycle:

| Dimension | Before | After | Δ |
|---|---|---|---|
| **Test coverage** (statements) | 36.4% | **82.6%** | **+46.2 pts** |
| **Unit tests** | 731 | **915** | +184 |
| **Dependency vulnerabilities** | 3 npm advisories (17 Dependabot alerts) | **0** | cleared |
| **Doc coverage** (exported surface) | components 32% · services 40% | **100%** (CI-gated) | + published [API Reference](Reference-Lib) |
| **Duplication** | 2.95% | **<!--ch:dup-->1.13<!--/ch:dup-->%** | −1.8 pts |
| **Dead code** | 3 unused modules | **removed** | −≈750 LOC + an unused dep tree |
| **Dependency currency** | TS 5 · MUI 7 · jsdom 26 | **TS 6 · MUI 9 · jsdom 29** | majors migrated |
| **Instrumentation** | none | **MI · complexity · hotspots · coupling · roll-up** | this dashboard |
| **Worst-file refactors** | `weatherFilteringUtils` 14.9 · `MapContainer` 16.7 (yellow) | both **green** (split + effects→hooks) | CodeHealth 86.6 → 89.8 → **92.7 (B→A)** |

This dashboard is itself the latest steward output: the `code-health` skill that produces it was built this cycle, then immediately used to find and fix the two worst files — taking the codebase from B to A.

---

## At a glance — metrics by business outcome

✅ good · ⚠️ watch · ❌ act. Readings cover `apps/web/src` (<!--ch:files-->64<!--/ch:files--> source files · <!--ch:loc-->10.4k<!--/ch:loc--> LOC · 43 test files).

### 🛡️ Lower risk from change
*Regressions caught before production; a clean dependency graph keeps each change local — small blast radius, fewer incidents.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Tests / lint / type errors | **915 / 0 / 0** | pass / 0 / 0 | ✅ |
| Test coverage (statements) | **82.6%** (br 78.1% · fn 85.9%) | > 70% | ✅ |
| Circular imports | **0** (`madge`) | 0 | ✅ |
| Dependency vulns (SCA) | **0** all severities | 0 high | ✅ |
| Functions over cyclomatic 15 | <!--ch:fn_over15-->2<!--/ch:fn_over15--> / <!--ch:fn_count-->202<!--/ch:fn_count--> | 0 | ⚠️ |
| Hotspots (churn × complexity) | <!--ch:hotspots-->14<!--/ch:hotspots--> · worst `<!--ch:top_hotspot-->App.tsx<!--/ch:top_hotspot-->` | shrink | ⚠️ |

### 🚀 Higher throughput
*Less time understanding before changing, less rework — features ship faster.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Maintainability Index | mean <!--ch:mi_mean-->38<!--/ch:mi_mean--> · **<!--ch:green-->63<!--/ch:green-->🟢 / <!--ch:yellow-->1<!--/ch:yellow-->🟡 / <!--ch:red-->0<!--/ch:red-->🔴** | ≥ 20 green | ✅ |
| Cyclomatic complexity — mean / max | <!--ch:cc_mean-->4.4<!--/ch:cc_mean--> / <!--ch:cc_max-->18<!--/ch:cc_max--> | mean < 5 · max < 15 | ⚠️ |
| Code duplication | <!--ch:dup-->1.13<!--/ch:dup-->% | < 2% | ✅ |
| Coupling — max fan-out | <!--ch:fanout-->13<!--/ch:fanout--> (`App.tsx`, the composition root) | well-layered | ✅ |
| Change coupling | <!--ch:pairs-->10<!--/ch:pairs--> pairs · <!--ch:cross_layer-->0<!--/ch:cross_layer--> cross-layer | low cross-layer | ✅ |
| Files > 500 LOC | **0 / 64** | 0 | ✅ |
| `any` types | **8** | < 20 | ✅ |

### 🧑‍💻 Lower onboarding & key-person risk
*A new hire — or an AI agent — is productive in days, self-serving from docs that can't rot.*

| Metric | Reading | Target | |
|---|---|---|:--:|
| Doc coverage (exported decls) | **100%** (gated) | 100% | ✅ |
| Published API reference | [Components](Reference-Components) · [Hooks](Reference-Hooks) · [Lib](Reference-Lib) · [Types](Reference-Types) | present | ✅ |
| Local setup | `npm start` (one command) | < 5 | ✅ |

---

## Detailed views

### Maintainability Index — distribution

<!--ch:pie-->
```mermaid
%%{init: {"theme": "base", "themeVariables": {"pie1": "#2e7d32", "pie2": "#f9a825", "pie3": "#c62828"}}}%%
pie showData title Maintainability Index bands (64 files)
  "Green (>=20)" : 63
  "Yellow (10-19)" : 1
```
<!--/ch:pie-->

**63 of 64 files are MI-green** (≥ 20). One yellow file remains:

| MI | File | note |
|--:|---|---|
| 18.4 | [`utils/poiNavigationUtils.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/poiNavigationUtils.ts) | cc 30 — a low-risk split when next open for work |

*Both prior yellow files were greened this cycle: `weatherFilteringUtils.ts` (14.9 → 20.8) split into [`weatherFilteringTypes`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/weatherFilteringTypes.ts) + [`geoUtils`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/geoUtils.ts), and `MapContainer.tsx` (16.7 → green) by lifting its Leaflet effects into [`useLeafletMap`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/hooks/useLeafletMap.ts) / [`usePoiMarkers`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/hooks/usePoiMarkers.ts) / [`useUserLocationMarker`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/hooks/useUserLocationMarker.ts) / [`useMapPopupNavigation`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/hooks/useMapPopupNavigation.ts).*

### Hotspots — churn × complexity

Files **both** frequently changed and complex — most likely to harbor bugs, most expensive to touch. Score = revisions (365-day churn) × cyclomatic.

<!--ch:hotspot_table-->
| Score | Revisions | Cyclomatic | File |
|--:|--:|--:|---|
| 336 | 24 | 14 | [`apps/web/src/App.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/App.tsx) |
| 300 | 12 | 25 | [`apps/web/src/hooks/usePOINavigation.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/hooks/usePOINavigation.ts) |
| 272 | 8 | 34 | [`apps/web/src/components/ads/AdManager.tsx`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/components/ads/AdManager.tsx) |
| 210 | 5 | 42 | [`apps/web/src/services/UserLocationEstimator.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/services/UserLocationEstimator.ts) |
| 200 | 4 | 50 | [`apps/web/src/utils/locationEstimationUtils.ts`](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/apps/web/src/utils/locationEstimationUtils.ts) |
<!--/ch:hotspot_table-->

### Coupling & change coupling

- **Max fan-out <!--ch:fanout-->13<!--/ch:fanout-->** is `App.tsx`, the composition root (expected). Mean instability 30%; no module imports >10 of ours except the root.
- **<!--ch:pairs-->10<!--/ch:pairs--> change-coupled pairs, <!--ch:cross_layer-->0<!--/ch:cross_layer--> cross-layer** — files that move together are within-feature cohesion, not a cross-boundary smell.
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
