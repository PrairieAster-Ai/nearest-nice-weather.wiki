# Sample PRD: Weather Filter v2

> 📝 **This is an illustrative PRD**, written to demonstrate how I scope a feature and weigh stakeholders. It builds on a real, documented problem on this project (see [Decision 5](Product-Decisions-and-Trade-offs)). The "stakeholders" and sign-offs are illustrative (this was a solo project) and are included to show the *shape* of the artifact I'd produce on a team.

**Author**: Robert Speer · **Status**: Draft (sample) · **Last Updated**: June 29, 2026
**Linked**: [Decision 5](Product-Decisions-and-Trade-offs) · [Experiment 3](Product-Metrics-and-Experiments) · backlog epic "Weather Filtering"

---

## 1. Problem

The v1 weather-preference filter uses **percentile thresholds** over the current result set. On small or skewed datasets it behaves unpredictably: "mild" can exclude obviously reasonable conditions, and users see "only 5 of 77 match" with no way to understand or adjust why. It generated more engineering churn than user value and is a known UX weakness.

## 2. Goal & non-goals

**Goal**: Give users a *predictable, legible* way to filter destinations by weather, and make the trade-off ("stricter filter = fewer places") visible and adjustable.

**Non-goals**: ML-based "ideal weather" prediction; activity-specific models ("good for kayaking"); changing the underlying weather data source. Those are deferred.

## 3. Success metrics

- **Primary**: result-usefulness (POI engagement rate after filtering) **up**.
- **Secondary**: filter **re-open rate down** (proxy for confusion/frustration); fewer "no results" dead-ends.
- **Guardrail**: page-load < 1s; no increase in zero-result sessions without a suggested next action.
- Validated via [Experiment 3](Product-Metrics-and-Experiments) (A/B vs. v1).

## 4. Proposed solution

1. Replace percentile thresholds with **absolute, user-set ranges** (temp, wind, precipitation) with sensible defaults.
2. Always show a live **"X of Y destinations match"** count as filters change.
3. When matches are low, offer a one-tap **"relax filters"** or **"expand radius"** instead of a dead end.

## 5. User stories

- *As a casual user, I want to set "comfortable temperature, low wind" and immediately see how many nearby spots qualify, so I trust the result.*
- *As a user with strict preferences, when nothing matches I want an obvious way to loosen up rather than a blank screen.*

## 6. Stakeholder considerations (the trade-offs)

| Stakeholder | What they want | Tension | How this PRD resolves it |
|-------------|----------------|---------|--------------------------|
| **Users** | Simple, predictable, never a dead end | Simplicity vs. control | Absolute ranges with good defaults: power without complexity; never a bare empty state |
| **Engineering** | Avoid the perf cost of recomputing on every slider tick | Live count vs. compute cost | Debounce + client-side filtering over already-fetched results; no extra API calls |
| **Data/Weather cost** | Don't multiply OpenWeather calls | Freshness vs. cost | Filter operates on cached result set; respects the existing caching ([Decision](Product-Decisions-and-Trade-offs)) |
| **Business** | Keep users engaged, support ad viewability | Fewer results = fewer ad slots | "Relax/expand" keeps sessions alive; match-count builds trust that drives return visits |
| **Design** | Legible, mobile-first | Information density on small screens | Single count line + collapsible ranges; defaults hide complexity |

**The core conflict** is *user control vs. engineering/data cost vs. ad inventory*. The resolution prioritizes **user trust** (legibility, no dead ends) because trust is the product's scarcest asset and the prerequisite for any retention or ad revenue, and it does so *without* new API cost, which protects the engineering and unit-economics concerns simultaneously.

## 7. Risks & mitigations

- *Users over-constrain and see few results*: live count + relax/expand affordance.
- *Defaults are wrong for the local climate*: start from observed distribution; tune from real usage data.
- *Scope creep toward activity-specific models*: explicitly a non-goal here.

## 8. Rollout

Behind a flag, then A/B vs. v1 ([Experiment 3](Product-Metrics-and-Experiments)), then ship if the primary metric is up and the re-open rate is down, then remove v1.

## 9. Sign-offs *(illustrative)*

| Role | Name | Status |
|------|------|--------|
| Product | R. Speer | ✅ |
| Engineering | *(reviewer)* | ☐ |
| Design | *(reviewer)* | ☐ |
| Data/Analytics | *(reviewer)* | ☐ |

---

*This PRD is a sample artifact. See [For Hiring Managers](For-Hiring-Managers) for context.*
