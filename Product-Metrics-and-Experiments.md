# Product Metrics & Experiments

*The metrics framework and experiment plan I'd run to take this from "built" to "validated."*

**Last Updated**: June 29, 2026

> **Forward-looking by necessity.** The product has no users yet, so there is no live data. This page defines *how I'd measure success and what I'd test first* — it's a plan, not a results report. (Engineering metrics like response time and test coverage are tracked on the [Project Status Dashboard](Project-Status-Dashboard); those are real. The *product* metrics below are not yet instrumented with real traffic.)

---

## The one metric that matters (North Star)

**Weekly "good trips found"** — distinct users who run a search, get results, and engage with a recommended destination (tap a POI / get directions) in a week.

It captures the core value (a *useful decision was made*), not vanity volume. It rises only if the product actually helps people choose where to go — which is exactly the hypothesis under test.

---

## Metric framework (HEART-style)

| Layer | Metric | Definition | Target (initial hypothesis) |
|-------|--------|------------|------------------------------|
| **Acquisition** | Visit→Search rate | % of sessions that run at least one search | > 60% |
| **Activation** | "Aha" rate | % of new users who reach results **and** engage a POI in session 1 | > 40% |
| **Engagement** | Searches / active user / week | depth of use | ≥ 2 |
| **Retention** | D7 / W4 return rate | % of activated users returning at day 7 / week 4 | D7 > 25%, W4 > 15% |
| **Task success** | Result usefulness | % of searches where a POI is engaged (proxy for "found something") | > 50% |
| **Revenue (later)** | RPM / ARPU | ad revenue per 1k sessions / per user-month | RPM benchmark; ARPU → $2/mo (assumption A5/A6) |

**Guardrail metrics** (must not regress while chasing the above): page-load < 1s, API error rate < 1%, and **no mock/fallback data ever served** ([Decision 4](Product-Decisions-and-Trade-offs)).

---

## Instrumentation needed first

Before any experiment, stand up: GA4 (or PostHog) event tracking on `search`, `results_shown`, `poi_engaged`, `directions_clicked`; the existing anonymous feedback capture; and a simple funnel dashboard. *Nothing else ships until this exists* — measuring is the prerequisite, per the [roadmap](Prioritization-and-Roadmap).

---

## First three experiments

### Experiment 1 — Demand fake-door *(validates A1/A2)*
- **Hypothesis**: people frame this as "where do I go?", not "what's the forecast?"
- **Setup**: two landing pages / ad creatives — *"Find nice weather near you"* vs *"Check the outdoor forecast"* — equal small spend.
- **Primary metric**: intent CTR to app. **Decision rule**: the decision-framing variant must win by ≥ 25% to proceed.
- **Cost/time**: ~$200, 1 week.

### Experiment 2 — Activation onboarding *(improves Activation)*
- **Hypothesis**: a first-visit location-permission + one-line explainer raises session-1 "aha" rate.
- **Setup**: A/B the onboarding flow (#219) vs. cold map. **Primary metric**: activation rate (results + POI engaged in session 1). **Guardrail**: bounce rate.
- **Decision rule**: ship if activation +5pts with no bounce regression. ~2 weeks once there's traffic.

### Experiment 3 — Weather-filter v2 *(task success)*
- **Hypothesis**: absolute, user-set thresholds + a visible "X of Y match" count beat opaque percentiles ([Decision 5](Product-Decisions-and-Trade-offs)).
- **Setup**: A/B v2 filter vs. v1. **Primary metric**: result-usefulness (POI engagement after filtering) + filter re-open rate (frustration proxy).
- **Decision rule**: ship if task-success up and re-open rate down.

---

## How this connects to the business case

Activation and D7/W4 retention are the inputs to the LTV/CAC model in the [Investment Case](Investment-One-Pager). Those numbers are currently **assumptions** ([A5/A6](Assumptions-and-Validation)); these experiments are how they'd become *measurements*. Until then, any revenue projection is a hypothesis — which is exactly how the business pages now label it.

*Related: [Assumptions & Validation](Assumptions-and-Validation) · [Prioritization & Roadmap](Prioritization-and-Roadmap) · [Product Decisions](Product-Decisions-and-Trade-offs)*
