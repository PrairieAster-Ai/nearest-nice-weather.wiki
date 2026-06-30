# Assumptions & Validation

*What this product bets on, what's actually proven, and how I'd test the rest.*

**Last Updated**: June 29, 2026

> **The honest frame.** This was a solo build that reached production but **never launched to users**. That means the *feasibility* (can it be built and run?) is proven, but most *desirability* (do people want it?) and *viability* (does the business work?) assumptions are **unvalidated**. Rather than dress hypotheses up as findings, this page states plainly what's evidenced and what isn't — and lays out the validation I would run before spending another dollar building.

---

## Job to be done (hypothesis)

> *When I have unexpectedly free time and want to be outside, I want to quickly find a nearby outdoor spot where the weather is actually nice right now, so I don't waste the window second-guessing or driving somewhere unpleasant.*

This is a **hypothesis**, not a validated JTBD — it's grounded in my own experience and reasoning, not in user interviews. Validating it is assumption A1 below.

---

## Assumption register

Legend — **Status**: ✅ Validated · 🟡 Partial/indirect · ❌ Unvalidated. **Type**: D = Desirability, V = Viability, F = Feasibility.

| # | Assumption | Type | Status | Evidence (or lack of) | How I'd test it |
|---|------------|:---:|:---:|------------------------|-----------------|
| A1 | Casual users frame the problem as *"where do I go?"* (a decision), not *"what's the forecast?"* (a lookup) | D | ❌ | None — reasoned from my own behavior | 8-10 problem-discovery interviews; "fake door" landing test measuring CTR on *"find nice weather near me"* vs *"check the forecast"* |
| A2 | Per-destination weather ranking beats a familiar city forecast enough to switch behavior | D | ❌ | None | Unmoderated prototype test (e.g. Maze) comparing task time + preference vs. opening a weather app |
| A3 | People will use a *map of ranked outdoor spots* over their existing habit (AllTrails / Google / weather app) | D | ❌ | None | Retention cohort after a small paid traffic test; 7-day return rate as the signal |
| A4 | The "casual outdoor enthusiast" segment (~500K MN) is real and reachable | D/V | 🟡 | Market sizing from BEA/Census ratios — *desk research, not demand signal* | Channel tests on r/Minnesota, MN hiking FB groups, local SEO; measure CAC per channel |
| A5 | Ad-supported B2C can clear ~$2.00/user/month | V | ❌ | Industry benchmark only; AdSense not live | Activate AdSense at small scale; measure real RPM against the assumption |
| A6 | LTV/CAC ≈ 3.8:1 holds (CAC ≤ $25, 4-yr retention) | V | ❌ | Modeled, not measured | Cannot test without users; CAC testable at ~$300-500 ad spend, LTV needs months of cohort data |
| A7 | Seasonality (MN winter) won't collapse engagement | V | ❌ | None | Year-long cohort retention; winter-activity POI coverage as mitigation |
| A8 | A 2,664-POI Minnesota database is accurate and broad enough to be useful | F/D | 🟡 | Data is loaded and queryable; **completeness/accuracy not user-verified** | Spot-audit against ground truth; in-app "is this right?" feedback once there are users |
| A9 | The product can be built and operated cheaply by one person | F | ✅ | **Proven** — live in production, ~220ms, serverless, 82.6% test coverage, low infra cost | n/a (validated) |
| A10 | Real-time weather can be served fast and affordably at the POI level | F | ✅ | **Proven** — OpenWeather + caching, sub-second loads | n/a (validated) |

---

## What this tells a reader

- **The build risk is retired.** A9/A10 are genuinely validated — the hard *technical* questions are answered.
- **The market risk is wide open.** A1-A7 are the assumptions a product manager should be nervous about, and I'm naming them as unproven rather than hiding them behind a polished deck.
- **The single most important next experiment** is A1/A2: cheap demand tests (fake-door + a handful of interviews) *before* any further building. That sequencing — de-risk desirability before investing in scope — is the decision I'd defend in an interview.

## The validation plan I'd run next (in order)

1. **Problem interviews (8-10)** → confirm/kill A1; refine the JTBD.
2. **Fake-door + landing test** → cheap desirability signal on A2/A3; measure intent CTR.
3. **Small paid-traffic cohort ($300-500)** → real CAC by channel (A4) and 7-day retention (A3/A7).
4. **AdSense at small scale** → real RPM vs. the $2/user assumption (A5).
5. Only **after** the above clear their thresholds → invest in POI expansion and features.

*Related: [Product Decisions & Trade-offs](Product-Decisions-and-Trade-offs) · [Product Metrics & Experiments](Product-Metrics-and-Experiments) · [Retrospective](Retrospective-Lessons-Learned)*
