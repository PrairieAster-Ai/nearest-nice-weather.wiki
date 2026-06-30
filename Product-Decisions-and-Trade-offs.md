# Product Decisions & Trade-offs

*A record of the consequential product decisions on this project — the option space, the call, the reasoning, and what I'd revisit.*

**Last Updated**: June 29, 2026
**Why this page exists**: A product manager is judged on decisions and judgment, not feature lists. These are real decisions made on Nearest Nice Weather, reconstructed from the codebase, [CLAUDE.md](https://github.com/PrairieAster-Ai/nearest-nice-weather/blob/main/CLAUDE.md), and commit history. The project is pre-launch, so most **outcomes are unvalidated** — I've labeled them honestly rather than claiming results I don't have.

---

## 1. Model the product around outdoor POIs, not city weather

- **Context**: The naïve build is "show the weather forecast for a place." Every general weather app already does that.
- **Options**: (a) City/region weather with a nice UI; (b) **weather attached to specific outdoor destinations** (parks, trails, nature reserves) so the user's question becomes *"where should I go outside right now?"*
- **Decision**: (b) — a POI-centric data model (`poi_locations`), with weather as an *attribute* of each destination, not the subject.
- **Why**: The actual job-to-be-done is a *decision* ("where do I go"), not a *lookup* ("what's the temp"). City-level weather can't answer it; you need per-destination conditions ranked by distance and preference.
- **Trade-off accepted**: A much harder data problem — sourcing, cleaning, and maintaining a real POI database (now 2,664 locations) instead of just calling a weather API.
- **Status / revisit**: This is the product's core differentiator. It's an *architectural* bet that's validated technically but **not yet validated with users** — the open question is whether casual users actually want destination-ranking vs. a familiar forecast. (Guarded against in [Assumptions & Validation](Assumptions-and-Validation).)

---

## 2. Pure B2C ad-supported — deliberately *not* B2B tourism operators

- **Context**: An obvious adjacent business is selling listings/leads to parks, resorts, and tourism operators (B2B). It's tempting because B2B revenue per customer is higher.
- **Options**: (a) B2C ad-supported consumer app; (b) B2B SaaS for tourism operators; (c) hybrid.
- **Decision**: (a), and explicitly **fence off B2B** as far-future appendix material so it can't creep into scope. (Enforced as a project rule in CLAUDE.md.)
- **Why**: B2C has lower CAC, faster validation cycles (weeks vs. months), a much larger addressable market, and no enterprise sales motion to build solo. B2B would have meant a sales-led company I couldn't run alone.
- **Trade-off accepted**: Monetization depends on *scale* (ad impressions), which is the hardest thing to get — so revenue is back-loaded and fragile if growth stalls.
- **Status / revisit**: The scoping discipline (refusing the shiny B2B adjacency) is the decision I'm most confident was *right for a solo founder*. If I had a sales partner, (c) hybrid would be worth re-opening.

---

## 3. Progressive Web App, not a native mobile app

- **Context**: The product is mobile-first ("I'm deciding where to go, on my phone").
- **Options**: (a) React Native / native iOS+Android; (b) **PWA**.
- **Decision**: (b) — a single React + Vite PWA.
- **Why**: One codebase instead of three, no app-store review latency or 15-30% fees, instant updates, and a URL that's shareable and SEO-discoverable — all of which matter more for a pre-PMF product that needs to *iterate fast and be found*.
- **Trade-off accepted**: Weaker device integration (push, deep OS hooks) and the loss of app-store as a discovery channel.
- **Status / revisit**: Right call for the validation stage. If the product found traction and retention depended on push notifications ("nice weather alert near you"), native would move back onto the table.

---

## 4. Never show mock or fallback data

- **Context**: When a weather API call fails or a region has thin data, the easy path is to show plausible-looking placeholder data so the UI never looks empty.
- **Options**: (a) graceful mock/fallback data; (b) **show real data or an honest empty state — never fake**.
- **Decision**: (b), as a hard product principle (CLAUDE.md "Data Integrity").
- **Why**: The entire value proposition is *trust in the recommendation*. A user who drives to a park based on a faked "72°F and sunny" loses trust permanently. An honest "no data" costs one session; a wrong answer costs the user.
- **Trade-off accepted**: Emptier-looking UI in edge cases, and more engineering to handle real failure states.
- **Status / revisit**: I'd keep this. It's a values decision more than a metrics decision — and the kind of line that's much cheaper to hold from day one than to retrofit.

---

## 5. Stop tuning the weather filter (knowing when a "fix" is a trap)

- **Context**: The weather-preference filter (find "mild/sunny/calm" conditions) repeatedly produced too few results, and each re-tune of the percentile thresholds (0.4 → 0.6 → 0.7) created new edge cases. It was consuming more time than feature work.
- **Options**: (a) keep tuning the percentile math toward a "perfect" filter; (b) **stop, document it as a known limitation, and protect feature time**.
- **Decision**: (b) — I wrote an explicit stop-rule into the project charter: don't adjust filter percentiles without a concrete user-driven requirement; treat "filter feels restrictive" as expected behavior for niche preferences, not a bug to chase.
- **Why**: Percentile filtering on a small, dynamic dataset is inherently unpredictable; chasing it was negative-ROI. Recognizing a rabbit hole and choosing *not* to optimize is itself a prioritization decision.
- **Trade-off accepted**: The filter remains blunt; a future absolute-threshold or user-configurable design is deferred.
- **Status / revisit**: With real usage data I'd revisit with **absolute, user-configurable thresholds + a visible "X of Y match" count**, rather than opaque percentiles. (This is the most honest "I got it wrong, then corrected the *process*" decision on the project.)

---

## 6. Accept dual-API maintenance overhead for development velocity

- **Context**: Production runs Vercel serverless functions; local dev runs an Express server. Keeping both in sync costs ~2-4 hrs/week.
- **Options**: (a) one runtime everywhere (slower local dev or heavier local emulation of serverless); (b) **two implementations** — Express locally, serverless in prod.
- **Decision**: (b), with the cost explicitly documented rather than hidden.
- **Why**: Fast local iteration mattered more than DRY purity during the build phase.
- **Trade-off accepted**: Real, ongoing duplication tax and a class of "works locally, breaks in prod" bugs.
- **Status / revisit**: This is the decision I'm *least* sure about. At any real team size I'd unify the runtime (or generate both from one source) — the velocity win doesn't survive a second developer. Documented as known tech debt.

---

## How I make decisions (the through-line)

1. **Start from the job-to-be-done**, not the feature (decisions 1, 3).
2. **Scope ruthlessly for the constraints I actually have** — solo, pre-revenue (decisions 2, 5, 6).
3. **Protect user trust and future-me** even at a near-term cost (decisions 4, 6).
4. **Separate "is this a bug" from "is this expected"** before optimizing (decision 5).
5. **Write the trade-off down** so the cost is visible and revisitable — including the ones I'd change.

*Related: [Assumptions & Validation](Assumptions-and-Validation) · [Prioritization & Roadmap](Prioritization-and-Roadmap) · [Retrospective](Retrospective-Lessons-Learned)*
