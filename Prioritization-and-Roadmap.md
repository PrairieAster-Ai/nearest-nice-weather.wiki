# Prioritization & Roadmap

*How work was prioritized, where the MVP line was drawn, and what the sequencing would be from here.*

**Last Updated**: June 29, 2026
**Backing data**: [GitHub Project board](https://github.com/orgs/PrairieAster-Ai/projects/2) — 30 items in a Capability → Epic → Story hierarchy with story-point estimates.

> The RICE scores below are **my illustrative estimates**, included to show the *method and reasoning*, not to imply precision. Pre-launch, "Reach" is a relative judgment (share of target users a feature touches), not a measured number — that's exactly why demand validation scores highest.

---

## RICE scoring (top of the backlog)

**RICE = (Reach × Impact × Confidence) ÷ Effort.** Reach 1-10 (relative), Impact {0.25, 0.5, 1, 2, 3}, Confidence 50-100%, Effort in person-weeks.

| Item (board epic/capability) | Reach | Impact | Conf | Effort | **RICE** | Notes |
|------------------------------|:----:|:-----:|:---:|:-----:|:-------:|-------|
| **Demand validation** (interviews + fake-door + paid cohort) | 10 | 3 | 80% | 1.5 | **16.0** | De-risks the assumptions everything else depends on. Cheapest, highest-leverage. |
| **Anonymous feedback + GA4 analytics** (measurement) | 9 | 2 | 90% | 1.5 | **10.8** | You can't prioritize what you can't measure; prerequisite for every later call. |
| **Onboarding / first-visit flow** (#219) | 8 | 2 | 70% | 1.5 | **7.5** | Activation lever — but worthless before demand is confirmed. |
| **Weather-filter v2** (absolute thresholds + "X of Y match" count) | 7 | 2 | 70% | 2 | **4.9** | Fixes a known UX weakness ([Decision 5](Product-Decisions-and-Trade-offs)). |
| **AdSense activation** (Revenue Generation) | 6 | 2 | 60% | 1 | **7.2** | Tests viability (RPM) — but only meaningful once there's traffic. |
| **POI expansion beyond 2,664** (Overpass automation) | 5 | 1 | 80% | 3 | **1.3** | Tempting and "productive," but scaling supply before proving demand is the classic trap. Deliberately low. |

**The signal**: validation and measurement out-score net-new features. The lowest-scoring item (more POIs) is the one that *feels* most like progress — naming that bias is the point of scoring.

---

## The MVP cut line

What shipped to production (the MVP) vs. what was deliberately deferred:

**✅ In the MVP (built & live)**
- Core weather-POI discovery map (the one thing that had to exist)
- Real-time weather integration + caching
- 2,664-POI Minnesota database + distance-based, auto-expanding search
- Weather-preference filtering (v1)
- Anonymous feedback capture, PWA shell

**✂️ Deliberately cut from v1 (in "Ready", not built)**
- User accounts / saved places / personalization → not needed to test the core hypothesis
- Social/community features, reviews, UGC → network-effects come *after* PMF, not before
- Native app, push notifications → see [Decision 3](Product-Decisions-and-Trade-offs)
- B2B/operator features → fenced off entirely ([Decision 2](Product-Decisions-and-Trade-offs))

**The cut principle**: ship the smallest thing that can test *"do people want destination-ranked nice weather?"* — and nothing that only matters *after* the answer is yes.

---

## Roadmap (Now / Next / Later)

Sequenced to **validate demand before scaling supply or features** — the opposite of the build-more-POIs instinct.

### 🔵 Now — *Prove demand (don't build features)*
- Run demand validation (A1-A3 in [Assumptions & Validation](Assumptions-and-Validation))
- Wire up real measurement (GA4 + feedback) so the next calls are data-driven
- **Gate**: ≥ target intent-CTR and 7-day retention before proceeding

### 🟢 Next — *If demand clears the gate*
- Weather-filter v2 (absolute thresholds + match count)
- Onboarding/activation flow
- AdSense activation → measure real RPM vs. the $2/user assumption

### ⚪ Later — *If unit economics hold*
- POI expansion + automated refresh
- Regional expansion (WI/IA)
- Retention features (saved places, alerts) — only if retention data justifies them

> Today the project sits **paused at the "Now" gate**: the product is built, but demand was never tested. If I restarted it, I would not write another feature until the Now column was green.

*Related: [Product Decisions & Trade-offs](Product-Decisions-and-Trade-offs) · [Assumptions & Validation](Assumptions-and-Validation) · [Product Metrics & Experiments](Product-Metrics-and-Experiments)*
